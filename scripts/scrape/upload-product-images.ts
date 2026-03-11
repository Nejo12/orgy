import "dotenv/config";
import { createClient, type SanityClient } from "@sanity/client";
import { createHash } from "node:crypto";
import { config as loadDotenv } from "dotenv";
import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { pathToFileURL } from "node:url";
import { requestText } from "./shared/http";
import { createLogger, toErrorMetadata } from "./shared/logger";
import { ensureDataDirectories, normalizeWhitespace, sanitizeFileName, toAbsoluteUrl } from "./shared/normalize";
import {
  DATA_DIRECTORIES,
  SCRAPER_DEFAULTS,
  type RawProductsOutput,
  type TransformedSanityProductsOutput,
} from "./shared/types";

loadDotenv({ path: ".env.local", override: false });

const logger = createLogger("scrape:upload-product-images");
const IMAGE_ASSET_QUERY =
  '*[_type == "sanity.imageAsset" && source.url == $sourceUrl][0]{_id}';
const PRODUCT_QUERY =
  '*[_type == "product" && _id in $ids]{_id,name,"images":coalesce(images, [])[]{_key,_type,alt,"assetRef":asset._ref}}';

export interface UploadCliOptions {
  inputPath: string;
  dryRun: boolean;
  limit?: number;
  fetchFallback: boolean;
  maxImages: number;
}

export interface UploadEnvConfig {
  projectId?: string;
  dataset?: string;
  apiVersion: string;
  token?: string;
}

export interface UploadCandidate {
  productId: string;
  sourceUrl: string;
  title: string;
  imageUrls: string[];
}

type UploadInputPayload = RawProductsOutput | TransformedSanityProductsOutput;

interface ProductImageProjection {
  _key?: string;
  _type?: "image";
  alt?: string;
  assetRef?: string;
}

interface ProductProjection {
  _id: string;
  name?: string;
  images?: ProductImageProjection[];
}

interface PatchImage {
  _key: string;
  _type: "image";
  alt?: string;
  asset: {
    _type: "reference";
    _ref: string;
  };
}

interface UploadSummary {
  totalCandidates: number;
  processed: number;
  patchedProducts: number;
  skippedProducts: number;
  missingProducts: number;
  discoveredImageUrls: number;
  uploadedAssets: number;
  reusedAssets: number;
  failedAssets: number;
  failedProducts: number;
}

function parsePositiveInteger(value: string | undefined): number | undefined {
  if (!value) {
    return undefined;
  }

  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return undefined;
  }

  return parsed;
}

function parseCliOptions(
  argv: string[] = process.argv.slice(2),
  env: NodeJS.ProcessEnv = process.env
): UploadCliOptions {
  let inputPath = env.SANITY_IMAGE_UPLOAD_INPUT_PATH || join(DATA_DIRECTORIES.raw, "products.json");
  let dryRun = env.SANITY_IMAGE_UPLOAD_DRY_RUN === "1" || env.SANITY_IMAGE_UPLOAD_DRY_RUN === "true";
  let limit = parsePositiveInteger(env.SANITY_IMAGE_UPLOAD_LIMIT);
  let fetchFallback =
    env.SANITY_IMAGE_UPLOAD_FETCH_FALLBACK !== "0" &&
    env.SANITY_IMAGE_UPLOAD_FETCH_FALLBACK !== "false";
  let maxImages = parsePositiveInteger(env.SANITY_IMAGE_UPLOAD_MAX_IMAGES) ?? 8;

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--dry-run") {
      dryRun = true;
      continue;
    }
    if (arg === "--no-dry-run") {
      dryRun = false;
      continue;
    }
    if (arg === "--no-fetch-fallback") {
      fetchFallback = false;
      continue;
    }
    if (arg === "--fetch-fallback") {
      fetchFallback = true;
      continue;
    }
    if (arg.startsWith("--limit=")) {
      const parsed = parsePositiveInteger(arg.slice("--limit=".length));
      if (parsed !== undefined) {
        limit = parsed;
      }
      continue;
    }
    if (arg === "--limit") {
      const parsed = parsePositiveInteger(argv[index + 1]);
      if (parsed !== undefined) {
        limit = parsed;
        index += 1;
      }
      continue;
    }
    if (arg.startsWith("--max-images=")) {
      const parsed = parsePositiveInteger(arg.slice("--max-images=".length));
      if (parsed !== undefined) {
        maxImages = parsed;
      }
      continue;
    }
    if (arg === "--max-images") {
      const parsed = parsePositiveInteger(argv[index + 1]);
      if (parsed !== undefined) {
        maxImages = parsed;
        index += 1;
      }
      continue;
    }
    if (arg.startsWith("--input=")) {
      const value = arg.slice("--input=".length).trim();
      if (value.length > 0) {
        inputPath = value;
      }
      continue;
    }
    if (arg === "--input") {
      const value = argv[index + 1];
      if (value && value.trim().length > 0) {
        inputPath = value.trim();
        index += 1;
      }
    }
  }

  if (maxImages > 8) {
    maxImages = 8;
  }

  return {
    inputPath,
    dryRun,
    limit,
    fetchFallback,
    maxImages,
  };
}

function resolveEnvConfig(env: NodeJS.ProcessEnv = process.env): UploadEnvConfig {
  return {
    projectId: env.SANITY_PROJECT_ID || env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: env.SANITY_DATASET || env.NEXT_PUBLIC_SANITY_DATASET || "production",
    apiVersion: env.SANITY_API_VERSION || "2024-03-10",
    token: env.SANITY_API_TOKEN,
  };
}

function hash(value: string, length: number = 24): string {
  return createHash("sha1").update(value).digest("hex").slice(0, length);
}

export function deterministicProductId(sourceUrl: string): string {
  return `product.${hash(sourceUrl, 24)}`;
}

function dedupeUrls(values: string[]): string[] {
  const unique = new Set<string>();
  for (const value of values) {
    const trimmed = value.trim();
    if (trimmed.length === 0) {
      continue;
    }
    unique.add(trimmed);
  }
  return Array.from(unique);
}

function imageValuesFromJsonLd(value: unknown, baseUrl: string): string[] {
  const urls: string[] = [];

  const collect = (node: unknown): void => {
    if (!node) {
      return;
    }

    if (Array.isArray(node)) {
      for (const entry of node) {
        collect(entry);
      }
      return;
    }

    if (typeof node === "string") {
      urls.push(toAbsoluteUrl(baseUrl, node));
      return;
    }

    if (typeof node !== "object") {
      return;
    }

    const record = node as Record<string, unknown>;
    if (record.image) {
      collect(record.image);
    }
  };

  collect(value);
  return urls;
}

export function extractImageUrlsFromHtml(html: string, pageUrl: string): string[] {
  const collected: string[] = [];
  const ogRegex = /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["'][^>]*>/gi;
  const imgRegex = /<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi;
  const jsonLdRegex =
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;

  let match: RegExpExecArray | null;
  while ((match = ogRegex.exec(html)) !== null) {
    if (match[1]) {
      collected.push(toAbsoluteUrl(pageUrl, match[1]));
    }
  }

  while ((match = jsonLdRegex.exec(html)) !== null) {
    if (!match[1]) {
      continue;
    }
    try {
      const parsed = JSON.parse(match[1]) as unknown;
      collected.push(...imageValuesFromJsonLd(parsed, pageUrl));
    } catch {
      // ignore malformed JSON-LD blocks
    }
  }

  while ((match = imgRegex.exec(html)) !== null) {
    if (match[1]) {
      collected.push(toAbsoluteUrl(pageUrl, match[1]));
    }
  }

  return dedupeUrls(
    collected.filter((url) => /^https?:\/\//i.test(url) && !url.toLowerCase().endsWith(".svg"))
  );
}

function parseRawProductsOutput(payload: unknown): RawProductsOutput {
  if (!payload || typeof payload !== "object") {
    throw new Error("Invalid products payload: expected object");
  }

  const parsed = payload as Partial<RawProductsOutput>;
  if (!Array.isArray(parsed.products)) {
    throw new Error("Invalid products payload: expected products array");
  }

  return {
    sourceName:
      typeof parsed.sourceName === "string" && parsed.sourceName.trim().length > 0
        ? parsed.sourceName
        : SCRAPER_DEFAULTS.sourceName,
    products: parsed.products,
    summary: {
      requested: parsed.summary?.requested ?? parsed.products.length,
      succeeded: parsed.summary?.succeeded ?? 0,
      failed: parsed.summary?.failed ?? 0,
    },
  };
}

function parseTransformedProductsOutput(payload: unknown): TransformedSanityProductsOutput {
  if (!payload || typeof payload !== "object") {
    throw new Error("Invalid transformed payload: expected object");
  }

  const parsed = payload as Partial<TransformedSanityProductsOutput>;
  if (!Array.isArray(parsed.products)) {
    throw new Error("Invalid transformed payload: expected products array");
  }

  return {
    importSource: typeof parsed.importSource === "string" ? parsed.importSource : SCRAPER_DEFAULTS.sourceName,
    products: parsed.products,
    imageCandidates: Array.isArray(parsed.imageCandidates) ? parsed.imageCandidates : [],
    summary: {
      total: parsed.summary?.total ?? parsed.products.length,
      transformed: parsed.summary?.transformed ?? parsed.products.length,
      skipped: parsed.summary?.skipped ?? 0,
    },
    skipped: Array.isArray(parsed.skipped) ? parsed.skipped : [],
  };
}

function parseUploadInputPayload(payload: unknown): UploadInputPayload {
  const parsedRecord = payload as Partial<RawProductsOutput & TransformedSanityProductsOutput> | undefined;
  if (
    parsedRecord &&
    typeof parsedRecord === "object" &&
    typeof parsedRecord.importSource === "string" &&
    Array.isArray(parsedRecord.products)
  ) {
    return parseTransformedProductsOutput(payload);
  }

  return parseRawProductsOutput(payload);
}

function collectRawUploadCandidates(raw: RawProductsOutput): UploadCandidate[] {
  const candidates: UploadCandidate[] = [];

  for (const record of raw.products) {
    if (record.status !== "ok" || !record.product) {
      continue;
    }

    const sourceUrl = record.sourceUrl?.trim();
    if (!sourceUrl) {
      continue;
    }

    const title = normalizeWhitespace(record.product.title || sourceUrl);
    const imageUrls = dedupeUrls([...(record.product.images ?? []), ...(record.product.imageUrls ?? [])]);
    candidates.push({
      productId: deterministicProductId(sourceUrl),
      sourceUrl,
      title,
      imageUrls,
    });
  }

  return candidates.sort((a, b) => a.productId.localeCompare(b.productId));
}

function collectTransformedUploadCandidates(
  transformed: TransformedSanityProductsOutput
): UploadCandidate[] {
  const candidates = (transformed.imageCandidates ?? [])
    .map((candidate) => {
      const sourceUrl = candidate.sourceUrl?.trim();
      if (!sourceUrl) {
        return null;
      }

      return {
        productId: candidate.productId?.trim() || deterministicProductId(sourceUrl),
        sourceUrl,
        title: sourceUrl,
        imageUrls: dedupeUrls(candidate.imageUrls ?? []),
      } satisfies UploadCandidate;
    })
    .filter((candidate): candidate is UploadCandidate => Boolean(candidate));

  return candidates.sort((a, b) => a.productId.localeCompare(b.productId));
}

export function collectUploadCandidates(payload: UploadInputPayload): UploadCandidate[] {
  if ("importSource" in payload) {
    return collectTransformedUploadCandidates(payload);
  }

  return collectRawUploadCandidates(payload);
}

function normalizeExistingImages(images: ProductImageProjection[] | undefined): PatchImage[] {
  if (!images || images.length === 0) {
    return [];
  }

  const result: PatchImage[] = [];
  for (const item of images) {
    if (!item.assetRef) {
      continue;
    }
    result.push({
      _key: item._key || hash(`existing:${item.assetRef}`, 12),
      _type: "image",
      ...(item.alt ? { alt: item.alt } : {}),
      asset: {
        _type: "reference",
        _ref: item.assetRef,
      },
    });
  }
  return result;
}

export function mergeProductImages(
  existing: ProductImageProjection[] | undefined,
  nextAssetRefs: string[],
  altText: string,
  maxImages: number
): PatchImage[] {
  const merged = normalizeExistingImages(existing);
  const existingRefs = new Set(merged.map((item) => item.asset._ref));

  for (const assetRef of nextAssetRefs) {
    if (merged.length >= maxImages || existingRefs.has(assetRef)) {
      continue;
    }
    merged.push({
      _key: hash(`new:${assetRef}`, 12),
      _type: "image",
      alt: altText,
      asset: {
        _type: "reference",
        _ref: assetRef,
      },
    });
    existingRefs.add(assetRef);
  }

  return merged;
}

function imageSignature(images: PatchImage[]): string {
  return images.map((item) => `${item.asset._ref}:${item.alt ?? ""}`).join("|");
}

function createWriteClient(config: UploadEnvConfig): SanityClient {
  if (!config.projectId) {
    throw new Error("Missing SANITY_PROJECT_ID (or NEXT_PUBLIC_SANITY_PROJECT_ID)");
  }
  if (!config.dataset) {
    throw new Error("Missing SANITY_DATASET (or NEXT_PUBLIC_SANITY_DATASET)");
  }
  if (!config.token) {
    throw new Error("Missing SANITY_API_TOKEN for asset upload and patch operations");
  }

  return createClient({
    projectId: config.projectId,
    dataset: config.dataset,
    apiVersion: config.apiVersion,
    token: config.token,
    useCdn: false,
  });
}

async function fetchFallbackImageUrls(sourceUrl: string): Promise<string[]> {
  const response = await requestText(sourceUrl, {
    timeoutMs: SCRAPER_DEFAULTS.timeoutMs,
    retries: SCRAPER_DEFAULTS.retries,
    retryDelayMs: SCRAPER_DEFAULTS.retryDelayMs,
    userAgent: SCRAPER_DEFAULTS.userAgent,
  });

  if (!response.ok) {
    return [];
  }

  return extractImageUrlsFromHtml(response.body, sourceUrl);
}

async function resolveAssetRefForSourceUrl(
  client: SanityClient,
  sourceUrl: string,
  assetCache: Map<string, string>,
  options: { dryRun: boolean; title: string; summary: UploadSummary }
): Promise<string | null> {
  const cached = assetCache.get(sourceUrl);
  if (cached) {
    return cached;
  }

  const existing = await client.fetch<{ _id: string } | null>(IMAGE_ASSET_QUERY, { sourceUrl });
  if (existing?._id) {
    assetCache.set(sourceUrl, existing._id);
    options.summary.reusedAssets += 1;
    return existing._id;
  }

  if (options.dryRun) {
    return `dryrun.${hash(sourceUrl, 24)}`;
  }

  const response = await fetch(sourceUrl, {
    method: "GET",
    headers: {
      "user-agent": SCRAPER_DEFAULTS.userAgent,
      accept: "image/*,*/*;q=0.8",
    },
  });

  if (!response.ok) {
    throw new Error(`Image download failed (${response.status})`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  const uploaded = await client.assets.upload("image", buffer, {
    filename: sanitizeFileName(basename(new URL(sourceUrl).pathname) || `${hash(sourceUrl, 12)}.jpg`),
    contentType: response.headers.get("content-type") || undefined,
    source: {
      id: hash(sourceUrl, 32),
      name: SCRAPER_DEFAULTS.sourceName,
      url: sourceUrl,
    },
    title: options.title,
  });

  const assetRef = uploaded._id;
  assetCache.set(sourceUrl, assetRef);
  options.summary.uploadedAssets += 1;
  return assetRef;
}

async function fetchProductsById(
  client: SanityClient,
  ids: string[]
): Promise<Map<string, ProductProjection>> {
  const products = await client.fetch<ProductProjection[]>(PRODUCT_QUERY, { ids });
  return new Map(products.map((product) => [product._id, product]));
}

export async function run(
  argv: string[] = process.argv.slice(2),
  env: NodeJS.ProcessEnv = process.env
): Promise<UploadSummary> {
  await ensureDataDirectories();

  const cli = parseCliOptions(argv, env);
  const config = resolveEnvConfig(env);
  const client = createWriteClient(config);

  logger.info("starting image upload pipeline", {
    inputPath: cli.inputPath,
    dryRun: cli.dryRun,
    limit: cli.limit,
    fetchFallback: cli.fetchFallback,
    maxImages: cli.maxImages,
  });

  const rawContent = await readFile(cli.inputPath, "utf8");
  const parsedPayload = parseUploadInputPayload(JSON.parse(rawContent) as unknown);
  const allCandidates = collectUploadCandidates(parsedPayload);
  const candidates = cli.limit ? allCandidates.slice(0, cli.limit) : allCandidates;

  const summary: UploadSummary = {
    totalCandidates: allCandidates.length,
    processed: 0,
    patchedProducts: 0,
    skippedProducts: 0,
    missingProducts: 0,
    discoveredImageUrls: 0,
    uploadedAssets: 0,
    reusedAssets: 0,
    failedAssets: 0,
    failedProducts: 0,
  };

  if (candidates.length === 0) {
    logger.info("no upload candidates found", { totalCandidates: allCandidates.length });
    return summary;
  }

  const productsById = await fetchProductsById(
    client,
    candidates.map((candidate) => candidate.productId)
  );
  const assetCache = new Map<string, string>();

  for (const candidate of candidates) {
    summary.processed += 1;
    const targetProduct = productsById.get(candidate.productId);
    if (!targetProduct) {
      summary.missingProducts += 1;
      logger.warn("product not found in dataset", {
        productId: candidate.productId,
        sourceUrl: candidate.sourceUrl,
      });
      continue;
    }

    try {
      let sourceImageUrls = candidate.imageUrls;
      if (sourceImageUrls.length === 0 && cli.fetchFallback) {
        sourceImageUrls = await fetchFallbackImageUrls(candidate.sourceUrl);
      }

      sourceImageUrls = dedupeUrls(sourceImageUrls).slice(0, cli.maxImages);
      summary.discoveredImageUrls += sourceImageUrls.length;

      if (sourceImageUrls.length === 0) {
        summary.skippedProducts += 1;
        logger.info("no source image URLs found; skipping product", {
          productId: candidate.productId,
          sourceUrl: candidate.sourceUrl,
        });
        continue;
      }

      const assetRefs: string[] = [];
      for (const imageUrl of sourceImageUrls) {
        try {
          const assetRef = await resolveAssetRefForSourceUrl(client, imageUrl, assetCache, {
            dryRun: cli.dryRun,
            title: targetProduct.name || candidate.title,
            summary,
          });
          if (assetRef) {
            assetRefs.push(assetRef);
          }
        } catch (error) {
          summary.failedAssets += 1;
          logger.warn("image upload failed", {
            productId: candidate.productId,
            imageUrl,
            error: toErrorMetadata(error),
          });
        }
      }

      if (assetRefs.length === 0) {
        summary.skippedProducts += 1;
        logger.info("no uploadable image assets resolved; skipping product patch", {
          productId: candidate.productId,
          sourceUrl: candidate.sourceUrl,
        });
        continue;
      }

      const mergedImages = mergeProductImages(
        targetProduct.images,
        assetRefs,
        targetProduct.name || candidate.title,
        cli.maxImages
      );
      const currentImages = normalizeExistingImages(targetProduct.images);
      const changed = imageSignature(currentImages) !== imageSignature(mergedImages);

      if (!changed) {
        summary.skippedProducts += 1;
        logger.info("product already has matching image assets", {
          productId: candidate.productId,
        });
        continue;
      }

      if (cli.dryRun) {
        summary.patchedProducts += 1;
        logger.info("dry-run: product images would be patched", {
          productId: candidate.productId,
          existing: currentImages.length,
          next: mergedImages.length,
        });
        continue;
      }

      await client.patch(candidate.productId).set({ images: mergedImages }).commit();
      summary.patchedProducts += 1;
      logger.info("patched product images", {
        productId: candidate.productId,
        existing: currentImages.length,
        next: mergedImages.length,
      });
    } catch (error) {
      summary.failedProducts += 1;
      logger.error("product image pipeline failed", {
        productId: candidate.productId,
        sourceUrl: candidate.sourceUrl,
        error: toErrorMetadata(error),
      });
    }
  }

  logger.info("image upload pipeline complete", { ...summary });
  return summary;
}

const isDirectExecution =
  process.argv[1] !== undefined && pathToFileURL(process.argv[1]).href === import.meta.url;

if (isDirectExecution) {
  run().catch((error) => {
    logger.error("Unhandled failure", { error: toErrorMetadata(error) });
    process.exitCode = 1;
  });
}
