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
  type TransformedSanityProduct,
  type TransformedSanityProductsOutput,
  type TransformedSanityProductsResult,
} from "./shared/types";

const logger = createLogger("scrape:transform-to-sanity");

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

function normalizeTimestamp(value: string | undefined): string | null {
  const cleaned = cleanText(value);
  if (!cleaned) {
    return null;
  }

  const parsed = Date.parse(cleaned);
  if (Number.isNaN(parsed)) {
    return null;
  }

  return new Date(parsed).toISOString();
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

function deriveCurrency(priceText?: string | null, compareAtPriceText?: string | null): string {
  const value = `${priceText ?? ""} ${compareAtPriceText ?? ""}`.toUpperCase();
  if (value.includes("USD") || value.includes("$")) {
    return "USD";
  }
  if (value.includes("GBP") || value.includes("£")) {
    return "GBP";
  }
  return "EUR";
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

function deriveCategory(record: RawProductPage): { category: string; subcategory: string | null } {
  const breadcrumbs = (record.product?.categoryBreadcrumbs ?? [])
    .map((item) => cleanText(item))
    .filter((item): item is string => Boolean(item));

  const filteredBreadcrumbs = breadcrumbs.filter(
    (item) => !HOME_BREADCRUMB_LABELS.has(item.toLowerCase())
  );

  if (filteredBreadcrumbs.length > 0) {
    return {
      category: filteredBreadcrumbs[0],
      subcategory: filteredBreadcrumbs.length > 1 ? filteredBreadcrumbs[1] : null,
    };
  }

  const categorySlugs = (record.categorySlugs ?? []).map((slug) => slugify(slug)).filter(Boolean);
  if (categorySlugs.length > 0) {
    return {
      category: humanizeSlug(categorySlugs[0]),
      subcategory: categorySlugs.length > 1 ? humanizeSlug(categorySlugs[1]) : null,
    };
  }

  return {
    category: "Uncategorized",
    subcategory: null,
  };
}

function deriveStockStatus(availabilityText?: string | null): "in_stock" | "out_of_stock" | "unknown" {
  const value = (availabilityText ?? "").toLowerCase();

  if (
    value.includes("out of stock") ||
    value.includes("sold out") ||
    value.includes("ausverkauft") ||
    value.includes("nicht vorr") ||
    value.includes("nicht verf") ||
    value.includes("unavailable")
  ) {
    return "out_of_stock";
  }

  if (
    value.includes("in stock") ||
    value.includes("instock") ||
    value.includes("verf") ||
    value.includes("lieferbar") ||
    value.includes("available") ||
    value.includes("auf lager")
  ) {
    return "in_stock";
  }

  return "unknown";
}

function normalizeImages(
  imageUrls: string[] | undefined,
  title: string | null
): Array<{ _key: string; sourceUrl: string; alt: string | null }> {
  if (!imageUrls || imageUrls.length === 0) {
    return [];
  }

  const unique = Array.from(
    new Set(
      imageUrls
        .map((url) => cleanText(url))
        .filter((url): url is string => Boolean(url))
    )
  ).sort((a, b) => a.localeCompare(b));

  return unique.map((url) => ({
    _key: toKey(url),
    sourceUrl: url,
    alt: title,
  }));
}

function normalizeVariants(
  variants: Array<{ label?: string; value: string }> | undefined
): Array<{ _key: string; label: string | null; value: string }> {
  if (!variants || variants.length === 0) {
    return [];
  }

  const normalized = variants
    .map((variant) => {
      const label = cleanText(variant.label);
      const value = cleanText(variant.value);
      if (!value) {
        return null;
      }

      return {
        label,
        value,
      };
    })
    .filter(
      (variant): variant is { label: string | null; value: string } => variant !== null
    )
    .sort((a, b) => `${a.label ?? ""}:${a.value}`.localeCompare(`${b.label ?? ""}:${b.value}`));

  const deduped: Array<{ _key: string; label: string | null; value: string }> = [];
  let previousKey: string | null = null;

  for (const variant of normalized) {
    const key = `${variant.label ?? ""}:${variant.value}`;
    if (key === previousKey) {
      continue;
    }

    deduped.push({
      _key: toKey(key),
      label: variant.label,
      value: variant.value,
    });

    previousKey = key;
  }

  return deduped;
}

function toTransformedProduct(
  record: RawProductPage,
  importSource: string
): TransformedSanityProduct | { skipped: { sourceUrl: string; reason: string } } {
  if (record.status !== "ok" || !record.product) {
    return {
      skipped: {
        sourceUrl: record.sourceUrl,
        reason: record.error ? `scrape_error:${record.error}` : "missing_product_payload",
      },
    };
  }

  const title = cleanText(record.product.title);
  const slug = deriveSlug(record.sourceUrl, cleanText(record.product.slug), title);
  const description = cleanText(record.product.descriptionText) ?? cleanText(record.product.descriptionHtml);
  const priceText = cleanText(record.product.priceText);
  const comparePriceText = cleanText(record.product.compareAtPriceText);
  const price = parsePriceText(priceText);
  const compareAtPrice = parsePriceText(comparePriceText);
  const currency = deriveCurrency(priceText, comparePriceText);
  const manufacturer = cleanText(record.product.manufacturer) ?? cleanText(record.product.brand);
  const sku = cleanText(record.product.sku);
  const stockStatus = deriveStockStatus(cleanText(record.product.availabilityText));
  const status = stockStatus === "out_of_stock" ? "soldout" : "active";
  const { category, subcategory } = deriveCategory(record);

  return {
    _id: deterministicId(record.sourceUrl),
    _type: "product",
    title: title ?? humanizeSlug(slug),
    slug: {
      _type: "slug",
      current: slug,
    },
    price,
    compareAtPrice,
    currency,
    description,
    category,
    subcategory,
    manufacturer,
    sku,
    stockStatus,
    status,
    sourceUrl: record.sourceUrl,
    importSource: cleanText(importSource) ?? SCRAPER_DEFAULTS.sourceName,
    scrapedAt: normalizeTimestamp(record.fetchedAt),
    importedAt: null,
    images: normalizeImages(record.product.imageUrls, title),
    variants: normalizeVariants(record.product.variants),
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
  const skipped: Array<{ sourceUrl: string; reason: string }> = [];

  for (const record of sortedRecords) {
    const result = toTransformedProduct(record, importSource);
    if ("skipped" in result) {
      skipped.push(result.skipped);
      continue;
    }

    transformed.push(result);
  }

  const products = transformed.sort((a, b) => a._id.localeCompare(b._id));

  const output: TransformedSanityProductsOutput = {
    importSource,
    products,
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
