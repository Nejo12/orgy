import "dotenv/config";
import { config as loadDotenv } from "dotenv";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { createLogger, toErrorMetadata } from "./shared/logger";
import { ensureDataDirectories, normalizeWhitespace, slugify, stableStringify } from "./shared/normalize";
import {
  DATA_DIRECTORIES,
  SCRAPER_DEFAULTS,
  type RawProductPage,
  type RawProductsOutput,
  type TransformedImageCandidate,
  type TransformedSanityProduct,
  type TransformedSanityProductsOutput,
  type TransformedSanityProductsResult,
} from "./shared/types";

const logger = createLogger("scrape:transform-to-sanity");
loadDotenv({ path: ".env.local", override: false });

const HOME_BREADCRUMB_LABELS = new Set(["home", "start", "startseite", "shop", "products"]);

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number.parseInt(dec, 10)));
}

function stripHtml(value: string): string {
  return value.replace(/<[^>]+>/g, " ");
}

function cleanText(value: string | undefined | null): string | null {
  if (!value) {
    return null;
  }

  const cleaned = normalizeWhitespace(decodeHtmlEntities(stripHtml(value))).replace(/\s+([.,;:!?])/g, "$1");
  return cleaned.length > 0 ? cleaned : null;
}

function hash(value: string, length: number = 24): string {
  return createHash("sha1").update(value).digest("hex").slice(0, length);
}

function toKey(value: string): string {
  return hash(value, 12);
}

function deterministicId(sourceUrl: string): string {
  return `product.${hash(sourceUrl, 24)}`;
}

function deterministicCategoryId(categorySlug: string): string {
  return `category.${categorySlug}`;
}

function deriveSlug(sourceUrl: string, slugValue?: string | null, titleValue?: string | null): string {
  const candidates: string[] = [];

  if (slugValue) {
    candidates.push(slugValue);
  }

  if (titleValue) {
    candidates.push(titleValue);
  }

  try {
    const parsed = new URL(sourceUrl);
    const segments = parsed.pathname.split("/").filter(Boolean);
    if (segments.length > 0) {
      candidates.push(segments[segments.length - 1]);
    }
  } catch {
    candidates.push(sourceUrl);
  }

  for (const candidate of candidates) {
    const slug = slugify(candidate);
    if (slug.length > 0) {
      return slug;
    }
  }

  return `product-${hash(sourceUrl, 8)}`;
}

function humanizeSlug(slug: string): string {
  return slug
    .split(/[-_]+/g)
    .filter(Boolean)
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join(" ");
}

function parsePriceText(value: string | null): number | null {
  if (!value) {
    return null;
  }

  const cleaned = value.replace(/[^\d,.-]/g, "");
  if (!cleaned) {
    return null;
  }

  const hasComma = cleaned.includes(",");
  const hasDot = cleaned.includes(".");
  let normalized = cleaned;

  if (hasComma && hasDot) {
    const lastComma = cleaned.lastIndexOf(",");
    const lastDot = cleaned.lastIndexOf(".");
    normalized =
      lastComma > lastDot ? cleaned.replace(/\./g, "").replace(",", ".") : cleaned.replace(/,/g, "");
  } else if (hasComma) {
    normalized = cleaned.replace(/\./g, "").replace(",", ".");
  } else {
    normalized = cleaned.replace(/,/g, "");
  }

  const parsed = Number.parseFloat(normalized);
  if (!Number.isFinite(parsed)) {
    return null;
  }

  return Math.round(parsed * 100) / 100;
}

function deriveCategory(record: RawProductPage): { name: string; slug: string; subcategory?: string } {
  const breadcrumbs = (record.product?.categoryBreadcrumbs ?? [])
    .map((item) => cleanText(item))
    .filter((item): item is string => Boolean(item));

  const filteredBreadcrumbs = breadcrumbs.filter(
    (item) => !HOME_BREADCRUMB_LABELS.has(item.toLowerCase())
  );

  if (filteredBreadcrumbs.length > 0) {
    const categoryName = filteredBreadcrumbs[0];
    return {
      name: categoryName,
      slug: slugify(categoryName) || "uncategorized",
      subcategory: filteredBreadcrumbs.length > 1 ? filteredBreadcrumbs[1] : undefined,
    };
  }

  const categorySlugs = (record.categorySlugs ?? []).map((slug) => slugify(slug)).filter(Boolean);
  if (categorySlugs.length > 0) {
    const categorySlug = categorySlugs[0];
    return {
      name: humanizeSlug(categorySlug),
      slug: categorySlug,
      subcategory: categorySlugs.length > 1 ? humanizeSlug(categorySlugs[1]) : undefined,
    };
  }

  return {
    name: "Uncategorized",
    slug: "uncategorized",
  };
}

function deriveProductStatus(availabilityText?: string | null): "active" | "soldout" {
  const value = (availabilityText ?? "").toLowerCase();

  if (
    value.includes("out of stock") ||
    value.includes("sold out") ||
    value.includes("ausverkauft") ||
    value.includes("nicht vorr") ||
    value.includes("nicht verf") ||
    value.includes("unavailable")
  ) {
    return "soldout";
  }
  return "active";
}

function normalizeImages(
  _imageUrls: string[] | undefined
): Array<{ _key: string; _type: "image"; alt?: string }> {
  // Image upload to Sanity assets is intentionally deferred. Returning an empty
  // array keeps document shape schema-compatible without invalid asset payloads.
  return [];
}

function normalizeSourceImageUrls(imageUrls?: string[] | null, legacyImageUrls?: string[] | null): string[] {
  const combined = [...(imageUrls ?? []), ...(legacyImageUrls ?? [])]
    .map((value) => normalizeWhitespace(value))
    .filter((value) => value.length > 0);

  return Array.from(new Set(combined)).sort((a, b) => a.localeCompare(b));
}

function truncateText(value: string | null, maxLength: number): string | undefined {
  if (!value) {
    return undefined;
  }

  if (value.length <= maxLength) {
    return value;
  }

  return `${value.slice(0, maxLength - 1).trimEnd()}…`;
}

function toPortableText(value: string | null): TransformedSanityProduct["description"] | undefined {
  if (!value) {
    return undefined;
  }

  const blockText = value.trim();
  if (blockText.length === 0) {
    return undefined;
  }

  return [
    {
      _key: toKey(`block:${blockText}`),
      _type: "block",
      style: "normal",
      markDefs: [],
      children: [
        {
          _key: toKey(`span:${blockText}`),
          _type: "span",
          marks: [],
          text: blockText,
        },
      ],
    },
  ];
}

function normalizeVariants(
  variants: Array<{ label?: string; value: string }> | undefined,
  sku: string | null
): TransformedSanityProduct["variants"] {
  if (!variants || variants.length === 0) {
    return undefined;
  }

  const normalized: Array<{ size?: string; color?: string }> = [];

  for (const variant of variants) {
    const label = cleanText(variant.label);
    const value = cleanText(variant.value);
    if (!value) {
      continue;
    }

    const loweredLabel = (label ?? "").toLowerCase();
    const isColor = loweredLabel.includes("color") || loweredLabel.includes("farbe");
    normalized.push(isColor ? { color: value } : { size: value });
  }

  normalized.sort((a, b) => `${a.size ?? ""}:${a.color ?? ""}`.localeCompare(`${b.size ?? ""}:${b.color ?? ""}`));

  const deduped: NonNullable<TransformedSanityProduct["variants"]> = [];
  let previousKey: string | null = null;

  for (const variant of normalized) {
    const key = `${variant.size ?? ""}:${variant.color ?? ""}:${sku ?? ""}`;
    if (key === previousKey) {
      continue;
    }

    deduped.push({
      _key: toKey(key),
      ...(variant.size ? { size: variant.size } : {}),
      ...(variant.color ? { color: variant.color } : {}),
      ...(sku ? { sku } : {}),
      stock: 0,
    });

    previousKey = key;
  }

  return deduped.length > 0 ? deduped : undefined;
}

type TransformedProductResult =
  | {
      product: TransformedSanityProduct;
      imageCandidate?: TransformedImageCandidate;
    }
  | { skipped: { sourceUrl: string; reason: string } };

function toTransformedProduct(
  record: RawProductPage
): TransformedProductResult {
  if (record.status !== "ok" || !record.product) {
    return {
      skipped: {
        sourceUrl: record.sourceUrl,
        reason: record.error ? `scrape_error:${record.error}` : "missing_product_payload",
      },
    };
  }

  const productName = cleanText(record.product.title);
  const slug = deriveSlug(record.sourceUrl, cleanText(record.product.slug), productName);
  const descriptionText =
    cleanText(record.product.descriptionText) ?? cleanText(record.product.descriptionHtml);
  const priceText = cleanText(record.product.priceText);
  const comparePriceText = cleanText(record.product.compareAtPriceText);
  const price = parsePriceText(priceText);
  if (price === null) {
    return {
      skipped: {
        sourceUrl: record.sourceUrl,
        reason: "missing_price",
      },
    };
  }

  const compareAtPrice = parsePriceText(comparePriceText) ?? undefined;
  const shortDescription = truncateText(descriptionText, 200);
  const description = toPortableText(descriptionText);
  const sku = cleanText(record.product.sku);
  const variants = normalizeVariants(record.product.variants, sku);
  const status = deriveProductStatus(cleanText(record.product.availabilityText));
  const category = deriveCategory(record);
  const productId = deterministicId(record.sourceUrl);
  const sourceImageUrls = normalizeSourceImageUrls(record.product.images, record.product.imageUrls);
  const tags = [cleanText(record.product.manufacturer) ?? cleanText(record.product.brand), category.subcategory]
    .filter((value): value is string => Boolean(value))
    .map((value) => value.trim());

  const product: TransformedSanityProduct = {
    _id: productId,
    _type: "product",
    name: productName ?? humanizeSlug(slug),
    slug: {
      _type: "slug",
      current: slug,
    },
    images: normalizeImages(sourceImageUrls),
    category: {
      _type: "reference",
      _ref: deterministicCategoryId(category.slug),
    },
    price,
    ...(compareAtPrice !== undefined ? { compareAtPrice } : {}),
    ...(shortDescription ? { shortDescription } : {}),
    ...(description ? { description } : {}),
    ...(variants ? { variants } : {}),
    ...(tags.length > 0 ? { tags: Array.from(new Set(tags)).sort((a, b) => a.localeCompare(b)) } : {}),
    featured: false,
    status,
  };

  return {
    product,
    ...(sourceImageUrls.length > 0
      ? {
          imageCandidate: {
            productId,
            sourceUrl: record.sourceUrl,
            imageUrls: sourceImageUrls,
          },
        }
      : {}),
  };
}

function toNdjson(products: TransformedSanityProduct[]): string {
  if (products.length === 0) {
    return "";
  }

  return `${products.map((product) => JSON.stringify(product)).join("\n")}\n`;
}

function parseRawProductsOutput(payload: unknown): RawProductsOutput {
  const parsed = payload as Partial<RawProductsOutput>;

  if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.products)) {
    throw new Error("Invalid products.json structure: expected { products: [] }");
  }

  return {
    sourceName:
      typeof parsed.sourceName === "string" && parsed.sourceName.trim().length > 0
        ? parsed.sourceName
        : SCRAPER_DEFAULTS.sourceName,
    products: parsed.products as RawProductPage[],
    summary: {
      requested: parsed.summary?.requested ?? parsed.products.length,
      succeeded: parsed.summary?.succeeded ?? 0,
      failed: parsed.summary?.failed ?? 0,
    },
  };
}

export function transformRawProducts(
  input: RawProductsOutput,
  importSourceOverride?: string
): TransformedSanityProductsResult {
  const importSource =
    cleanText(importSourceOverride) ?? cleanText(input.sourceName) ?? SCRAPER_DEFAULTS.sourceName;

  const sortedRecords = [...input.products].sort((a, b) => a.sourceUrl.localeCompare(b.sourceUrl));
  const transformed: TransformedSanityProduct[] = [];
  const imageCandidates: TransformedImageCandidate[] = [];
  const skipped: Array<{ sourceUrl: string; reason: string }> = [];

  for (const record of sortedRecords) {
    const result = toTransformedProduct(record);
    if ("skipped" in result) {
      skipped.push(result.skipped);
      continue;
    }

    transformed.push(result.product);
    if (result.imageCandidate) {
      imageCandidates.push(result.imageCandidate);
    }
  }

  const products = transformed.sort((a, b) => a._id.localeCompare(b._id));

  const output: TransformedSanityProductsOutput = {
    importSource,
    products,
    imageCandidates: imageCandidates.sort((a, b) => a.productId.localeCompare(b.productId)),
    summary: {
      total: sortedRecords.length,
      transformed: products.length,
      skipped: skipped.length,
    },
    skipped: skipped.sort((a, b) => a.sourceUrl.localeCompare(b.sourceUrl)),
  };

  return {
    output,
    ndjson: toNdjson(products),
  };
}

export async function run(): Promise<void> {
  await ensureDataDirectories();

  const inputPath = join(DATA_DIRECTORIES.raw, "products.json");
  const previewPath = join(DATA_DIRECTORIES.transformed, "sanity-products.preview.json");
  const ndjsonPath = join(DATA_DIRECTORIES.transformed, "sanity-products.ndjson");

  let rawContent: string;
  try {
    rawContent = await readFile(inputPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      throw new Error(`Missing input file: ${inputPath}. Run fetch-product-pages.ts first.`);
    }
    throw error;
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawContent) as unknown;
  } catch {
    throw new Error(`Invalid JSON in ${inputPath}`);
  }

  const parsedInput = parseRawProductsOutput(payload);
  const transformed = transformRawProducts(parsedInput, SCRAPER_DEFAULTS.sourceName);

  await writeFile(previewPath, stableStringify(transformed.output) + "\n", "utf8");
  await writeFile(ndjsonPath, transformed.ndjson, "utf8");

  logger.info("transform complete", {
    inputPath,
    previewPath,
    ndjsonPath,
    total: transformed.output.summary.total,
    transformed: transformed.output.summary.transformed,
    skipped: transformed.output.summary.skipped,
  });
}

const isDirectExecution =
  process.argv[1] !== undefined && pathToFileURL(process.argv[1]).href === import.meta.url;

if (isDirectExecution) {
  run().catch((error) => {
    logger.error("Unhandled failure", {
      error: toErrorMetadata(error),
    });
    process.exitCode = 1;
  });
}
