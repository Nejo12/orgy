import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { requestText } from "./shared/http";
import { createLogger, toErrorMetadata } from "./shared/logger";
import {
  canonicalizeUrl,
  ensureDataDirectories,
  normalizeWhitespace,
  sortedUnique,
  stableStringify,
  toAbsoluteUrl,
} from "./shared/normalize";
import {
  DATA_DIRECTORIES,
  SCRAPER_DEFAULTS,
  type ProductLinkOutputItem,
  type ProductLinksOutput,
  type RawProductData,
  type RawProductPage,
  type RawProductVariantOption,
  type RawProductsOutput,
} from "./shared/types";

const logger = createLogger("scrape:fetch-product-pages");

const JSON_LD_SCRIPT_REGEX =
  /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
const META_TAG_REGEX = /<meta\b[^>]*>/gi;
const ATTR_REGEX = /(\w[\w:-]*)\s*=\s*(["'])(.*?)\2/g;
const H1_REGEX = /<h1\b[^>]*>([\s\S]*?)<\/h1>/i;
const BREADCRUMB_BLOCK_REGEX =
  /<(nav|div)\b[^>]*class=["'][^"']*breadcrumb[^"']*["'][^>]*>([\s\S]*?)<\/\1>/i;
const OPTION_VALUE_REGEX = /<option\b[^>]*>([\s\S]*?)<\/option>/gi;
const SELECT_BLOCK_REGEX = /<select\b([^>]*)>([\s\S]*?)<\/select>/gi;
const DATA_IMG_ORIGINAL_REGEX = /\bdata-img-original\s*=\s*["']([^"']+)["']/gi;
const DATA_IMG_LARGE_REGEX = /\bdata-img-large\s*=\s*["']([^"']+)["']/gi;
const IMG_ITEMPROP_IMAGE_TAG_REGEX = /<img\b[^>]*itemprop\s*=\s*["']image["'][^>]*>/gi;
const WORDPRESS_IMG_SRC_REGEX = /<img\b[^>]*\b(?:src|data-src)\s*=\s*["']([^"']*\/wp-content\/[^"']+)["'][^>]*>/gi;
const SRCSET_URL_REGEX = /^\s*([^,\s]+)/;
const SKU_LABEL_REGEX =
  /(?:sku|artikelnummer)\s*:?\s*<\/[^>]+>\s*<[^>]+>([^<]+)<\/[^>]+>/i;
const SKU_TEXT_REGEX = /(?:\bsku\b|artikelnummer)\s*:?\s*([a-z0-9._-]+)/i;
const MANUFACTURER_REGEX =
  /(?:marke|hersteller|manufacturer|brand)\s*:?\s*<\/[^>]+>\s*<[^>]+>([^<]+)<\/[^>]+>/i;
const AVAILABILITY_TEXT_REGEX =
  /(in\s*stock|out\s*of\s*stock|verf[üu]gbar|nicht\s*vorr[äa]tig|lieferbar)/i;

interface ResolvedProductLink {
  productUrl: string;
  categorySlugs: string[];
}

interface JsonLdNode {
  [key: string]: unknown;
}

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

function stripTags(value: string): string {
  return value.replace(/<[^>]+>/g, " ");
}

function cleanText(value: string | undefined): string | undefined {
  if (!value) {
    return undefined;
  }

  const cleaned = normalizeWhitespace(decodeHtmlEntities(stripTags(value))).replace(
    /\s+([.,;:!?])/g,
    "$1"
  );
  return cleaned || undefined;
}

function firstNonEmpty(...values: Array<string | undefined>): string | undefined {
  return values.find((value) => value !== undefined && value.trim().length > 0)?.trim();
}

function toStringValue(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function toRecord(value: unknown): Record<string, unknown> | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return undefined;
  }
  return value as Record<string, unknown>;
}

function toRecordArray(value: unknown): Record<string, unknown>[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((entry) => toRecord(entry))
    .filter((entry): entry is Record<string, unknown> => Boolean(entry));
}

function parseJsonLdBlocks(html: string): JsonLdNode[] {
  const blocks: JsonLdNode[] = [];
  JSON_LD_SCRIPT_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = JSON_LD_SCRIPT_REGEX.exec(html)) !== null) {
    const scriptContent = match[1]?.trim();
    if (!scriptContent) {
      continue;
    }

    try {
      const parsed = JSON.parse(scriptContent) as unknown;
      blocks.push(...collectJsonLdNodes(parsed));
    } catch {
      continue;
    }
  }

  return blocks;
}

function collectJsonLdNodes(payload: unknown): JsonLdNode[] {
  if (!payload) {
    return [];
  }

  if (Array.isArray(payload)) {
    return payload.flatMap((entry) => collectJsonLdNodes(entry));
  }

  const record = toRecord(payload);
  if (!record) {
    return [];
  }

  const collected: JsonLdNode[] = [record];
  if (Array.isArray(record["@graph"])) {
    collected.push(...collectJsonLdNodes(record["@graph"]));
  }

  return collected;
}

function hasJsonLdType(node: JsonLdNode, type: string): boolean {
  const typeValue = node["@type"];
  if (typeof typeValue === "string") {
    return typeValue.toLowerCase() === type.toLowerCase();
  }

  if (Array.isArray(typeValue)) {
    return typeValue.some((entry) =>
      typeof entry === "string" ? entry.toLowerCase() === type.toLowerCase() : false
    );
  }

  return false;
}

function extractMetaContent(html: string, key: string, attr: "property" | "name"): string | undefined {
  META_TAG_REGEX.lastIndex = 0;
  let tagMatch: RegExpExecArray | null;

  while ((tagMatch = META_TAG_REGEX.exec(html)) !== null) {
    const tag = tagMatch[0];
    const attrs = new Map<string, string>();
    ATTR_REGEX.lastIndex = 0;
    let attrMatch: RegExpExecArray | null;

    while ((attrMatch = ATTR_REGEX.exec(tag)) !== null) {
      attrs.set(attrMatch[1].toLowerCase(), attrMatch[3]);
    }

    if (attrs.get(attr) !== key) {
      continue;
    }

    const content = attrs.get("content");
    if (content) {
      return cleanText(content);
    }
  }

  return undefined;
}

function extractTitle(html: string, productNode?: JsonLdNode): string | undefined {
  const fromJsonLd = cleanText(toStringValue(productNode?.name));
  const fromOg = extractMetaContent(html, "og:title", "property");

  const h1Match = html.match(H1_REGEX);
  const fromH1 = cleanText(h1Match?.[1]);

  return firstNonEmpty(fromJsonLd, fromOg, fromH1);
}

function deriveSlug(urlValue: string): string | undefined {
  try {
    const parsed = new URL(urlValue);
    const segments = parsed.pathname.split("/").filter(Boolean);
    return segments.length > 0 ? segments[segments.length - 1] : undefined;
  } catch {
    return undefined;
  }
}

function extractOfferNode(productNode?: JsonLdNode): Record<string, unknown> | undefined {
  if (!productNode) {
    return undefined;
  }

  const offers = productNode.offers;
  if (Array.isArray(offers)) {
    return toRecord(offers[0]);
  }

  return toRecord(offers);
}

function extractPriceText(html: string, productNode?: JsonLdNode): string | undefined {
  const offer = extractOfferNode(productNode);
  const offerPrice = cleanText(toStringValue(offer?.price));
  const currency = cleanText(toStringValue(offer?.priceCurrency));
  if (offerPrice) {
    return currency ? `${offerPrice} ${currency}` : offerPrice;
  }

  const itemPropMatch = html.match(/itemprop=["']price["'][^>]*content=["']([^"']+)["']/i);
  if (itemPropMatch?.[1]) {
    return cleanText(itemPropMatch[1]);
  }

  const priceBlockMatch = html.match(
    /<(span|p|div)\b[^>]*class=["'][^"']*price[^"']*["'][^>]*>([\s\S]*?)<\/\1>/i
  );

  return cleanText(priceBlockMatch?.[2]);
}

function extractComparePriceText(html: string): string | undefined {
  const delMatch = html.match(/<del\b[^>]*>([\s\S]*?)<\/del>/i);
  return cleanText(delMatch?.[1]);
}

function extractDescription(html: string, productNode?: JsonLdNode): {
  descriptionText?: string;
  descriptionHtml?: string;
} {
  const descriptionBlockMatch = html.match(
    /<div\b[^>]*(id=["']tab-description["']|class=["'][^"']*woocommerce-product-details__short-description[^"']*["'])[^>]*>([\s\S]*?)<\/div>/i
  );

  const descriptionHtml = descriptionBlockMatch?.[2]?.trim();
  const fromHtml = cleanText(descriptionBlockMatch?.[2]);
  const fromJsonLd = cleanText(toStringValue(productNode?.description));
  const fromMeta = extractMetaContent(html, "description", "name");

  return {
    descriptionHtml: descriptionHtml || undefined,
    descriptionText: firstNonEmpty(fromHtml, fromJsonLd, fromMeta),
  };
}

function parseTagAttributes(tag: string): Map<string, string> {
  const attrs = new Map<string, string>();
  ATTR_REGEX.lastIndex = 0;
  let attrMatch: RegExpExecArray | null;
  while ((attrMatch = ATTR_REGEX.exec(tag)) !== null) {
    attrs.set(attrMatch[1].toLowerCase(), attrMatch[3]);
  }
  return attrs;
}

function srcFromSrcset(srcsetValue: string | undefined): string | undefined {
  if (!srcsetValue) {
    return undefined;
  }

  const first = srcsetValue.split(",")[0];
  if (!first) {
    return undefined;
  }

  const srcsetMatch = first.match(SRCSET_URL_REGEX);
  return srcsetMatch?.[1];
}

function addImageCandidate(collected: Set<string>, sourceUrl: string, candidate: string | undefined): void {
  if (!candidate) {
    return;
  }

  const absolute = toAbsoluteUrl(sourceUrl, candidate);
  if (!/^https?:\/\//i.test(absolute)) {
    return;
  }

  if (/streetshop-logo/i.test(absolute)) {
    return;
  }

  collected.add(absolute);
}

function extractMetaItempropImageContents(html: string): string[] {
  const urls: string[] = [];
  META_TAG_REGEX.lastIndex = 0;
  let tagMatch: RegExpExecArray | null;

  while ((tagMatch = META_TAG_REGEX.exec(html)) !== null) {
    const attrs = parseTagAttributes(tagMatch[0]);
    if (attrs.get("itemprop") !== "image") {
      continue;
    }

    const content = attrs.get("content");
    if (content && content.trim().length > 0) {
      urls.push(content.trim());
    }
  }

  return urls;
}

function extractImageUrls(html: string, sourceUrl: string, productNode?: JsonLdNode): string[] {
  const collected = new Set<string>();

  const jsonLdImages = productNode?.image;
  if (typeof jsonLdImages === "string") {
    addImageCandidate(collected, sourceUrl, jsonLdImages);
  }

  if (Array.isArray(jsonLdImages)) {
    for (const image of jsonLdImages) {
      if (typeof image === "string") {
        addImageCandidate(collected, sourceUrl, image);
      } else {
        const imageObj = toRecord(image);
        const imageUrl = toStringValue(imageObj?.url);
        addImageCandidate(collected, sourceUrl, imageUrl);
      }
    }
  }

  const ogImage = extractMetaContent(html, "og:image", "property");
  addImageCandidate(collected, sourceUrl, ogImage);

  DATA_IMG_ORIGINAL_REGEX.lastIndex = 0;
  let originalMatch: RegExpExecArray | null;
  while ((originalMatch = DATA_IMG_ORIGINAL_REGEX.exec(html)) !== null) {
    addImageCandidate(collected, sourceUrl, originalMatch[1]);
  }

  DATA_IMG_LARGE_REGEX.lastIndex = 0;
  let largeMatch: RegExpExecArray | null;
  while ((largeMatch = DATA_IMG_LARGE_REGEX.exec(html)) !== null) {
    addImageCandidate(collected, sourceUrl, largeMatch[1]);
  }

  for (const contentUrl of extractMetaItempropImageContents(html)) {
    addImageCandidate(collected, sourceUrl, contentUrl);
  }

  IMG_ITEMPROP_IMAGE_TAG_REGEX.lastIndex = 0;
  let itempropImgMatch: RegExpExecArray | null;
  while ((itempropImgMatch = IMG_ITEMPROP_IMAGE_TAG_REGEX.exec(html)) !== null) {
    const attrs = parseTagAttributes(itempropImgMatch[0]);
    const directSrc = attrs.get("src");
    const dataSrc = attrs.get("data-src");
    const srcset = srcFromSrcset(attrs.get("srcset"));
    addImageCandidate(collected, sourceUrl, directSrc);
    addImageCandidate(collected, sourceUrl, dataSrc);
    addImageCandidate(collected, sourceUrl, srcset);
  }

  WORDPRESS_IMG_SRC_REGEX.lastIndex = 0;
  let wordpressImgMatch: RegExpExecArray | null;
  while ((wordpressImgMatch = WORDPRESS_IMG_SRC_REGEX.exec(html)) !== null) {
    addImageCandidate(collected, sourceUrl, wordpressImgMatch[1]);
  }

  return sortedUnique(Array.from(collected));
}

function extractBreadcrumbsFromHtml(html: string): string[] {
  const blockMatch = html.match(BREADCRUMB_BLOCK_REGEX);
  if (!blockMatch?.[2]) {
    return [];
  }

  const labelMatches = Array.from(blockMatch[2].matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi));
  const labels = labelMatches
    .map((match) => cleanText(match[1]))
    .filter((value): value is string => Boolean(value));

  return sortedUnique(labels);
}

function extractBreadcrumbsFromJsonLd(nodes: JsonLdNode[]): string[] {
  const breadcrumbNode = nodes.find((node) => hasJsonLdType(node, "BreadcrumbList"));
  if (!breadcrumbNode) {
    return [];
  }

  const items = toRecordArray(breadcrumbNode.itemListElement);
  const labels = items
    .map((item) => {
      const itemData = toRecord(item.item);
      return cleanText(toStringValue(itemData?.name) ?? toStringValue(item.name));
    })
    .filter((value): value is string => Boolean(value));

  return sortedUnique(labels);
}

function normalizeAvailability(value: string | undefined): string | undefined {
  if (!value) {
    return undefined;
  }

  if (value.includes("/")) {
    const normalized = value.split("/").filter(Boolean).pop();
    return normalized ? normalizeWhitespace(normalized) : undefined;
  }

  return normalizeWhitespace(value);
}

function extractManufacturer(html: string): string | undefined {
  const match = html.match(MANUFACTURER_REGEX);
  return cleanText(match?.[1]);
}

function extractSku(html: string, productNode?: JsonLdNode): string | undefined {
  const fromJsonLd = cleanText(toStringValue(productNode?.sku));
  if (fromJsonLd) {
    return fromJsonLd;
  }

  const itemPropSku = html.match(/itemprop=["']sku["'][^>]*content=["']([^"']+)["']/i);
  if (itemPropSku?.[1]) {
    return cleanText(itemPropSku[1]);
  }

  const skuLabel = html.match(SKU_LABEL_REGEX);
  if (skuLabel?.[1]) {
    return cleanText(skuLabel[1]);
  }

  const skuText = html.match(SKU_TEXT_REGEX);
  return cleanText(skuText?.[1]);
}

function extractAvailability(html: string, productNode?: JsonLdNode): string | undefined {
  const offer = extractOfferNode(productNode);
  const fromJsonLd = normalizeAvailability(cleanText(toStringValue(offer?.availability)));
  if (fromJsonLd) {
    return fromJsonLd;
  }

  const match = html.match(AVAILABILITY_TEXT_REGEX);
  return cleanText(match?.[1]);
}

function extractVariants(html: string): RawProductVariantOption[] {
  const variants: RawProductVariantOption[] = [];

  SELECT_BLOCK_REGEX.lastIndex = 0;
  let selectMatch: RegExpExecArray | null;
  while ((selectMatch = SELECT_BLOCK_REGEX.exec(html)) !== null) {
    const selectAttrs = (selectMatch[1] || "").toLowerCase();
    const optionsHtml = selectMatch[2] || "";

    if (!selectAttrs.includes("size") && !selectAttrs.includes("variation") && !selectAttrs.includes("attribute_pa")) {
      continue;
    }

    OPTION_VALUE_REGEX.lastIndex = 0;
    let optionMatch: RegExpExecArray | null;
    while ((optionMatch = OPTION_VALUE_REGEX.exec(optionsHtml)) !== null) {
      const optionText = cleanText(optionMatch[1]);
      if (!optionText || optionText === "Choose an option") {
        continue;
      }

      variants.push({
        label: selectAttrs.includes("size") ? "size" : "variant",
        value: optionText,
      });
    }
  }

  const rowMatches = Array.from(
    html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)
  );

  for (const rowMatch of rowMatches) {
    const rowHtml = rowMatch[1];
    if (!/size|größe|groesse|variante|variation/i.test(rowHtml)) {
      continue;
    }

    const cells = Array.from(rowHtml.matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)).map((cell) =>
      cleanText(cell[1])
    );

    if (cells.length >= 2 && cells[0] && cells[1]) {
      variants.push({
        label: cells[0].toLowerCase(),
        value: cells[1],
      });
    }
  }

  return variants
    .filter((variant) => variant.value.trim().length > 0)
    .sort((a, b) => `${a.label ?? ""}:${a.value}`.localeCompare(`${b.label ?? ""}:${b.value}`))
    .filter((variant, index, array) => {
      const current = `${variant.label ?? ""}:${variant.value}`;
      const previous = index > 0 ? `${array[index - 1].label ?? ""}:${array[index - 1].value}` : undefined;
      return current !== previous;
    });
}

function extractBrand(productNode?: JsonLdNode): string | undefined {
  const brandNode = productNode?.brand;
  if (typeof brandNode === "string") {
    return cleanText(brandNode);
  }

  const brandRecord = toRecord(brandNode);
  return cleanText(toStringValue(brandRecord?.name));
}

function parseProductLinksInput(input: ProductLinksOutput, baseUrl: string): ResolvedProductLink[] {
  const merged = new Map<string, Set<string>>();

  for (const entry of input.links) {
    const absolute = canonicalizeUrl(toAbsoluteUrl(baseUrl, entry.productUrl));
    const categorySlugs = Array.isArray(entry.categorySlugs) ? entry.categorySlugs : [];
    const existing = merged.get(absolute) ?? new Set<string>();

    for (const categorySlug of categorySlugs) {
      if (typeof categorySlug === "string" && categorySlug.trim()) {
        existing.add(categorySlug.trim());
      }
    }

    merged.set(absolute, existing);
  }

  return Array.from(merged.entries())
    .map(([productUrl, categorySlugs]) => ({
      productUrl,
      categorySlugs: sortedUnique(Array.from(categorySlugs)),
    }))
    .sort((a, b) => a.productUrl.localeCompare(b.productUrl));
}

async function loadProductLinks(filePath: string, baseUrl: string): Promise<ResolvedProductLink[]> {
  let fileContent: string;
  try {
    fileContent = await readFile(filePath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      throw new Error(`Missing input file: ${filePath}. Run fetch-category-pages.ts first.`);
    }
    throw error;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(fileContent) as unknown;
  } catch {
    throw new Error(`Invalid JSON in ${filePath}`);
  }

  const input = parsed as Partial<ProductLinksOutput>;
  if (!input || !Array.isArray(input.links)) {
    throw new Error(`Invalid product links structure in ${filePath}`);
  }

  const sanitized: ProductLinksOutput = {
    sourceName: typeof input.sourceName === "string" ? input.sourceName : SCRAPER_DEFAULTS.sourceName,
    links: input.links.filter(
      (entry): entry is ProductLinkOutputItem =>
        Boolean(
          entry &&
            typeof entry === "object" &&
            typeof (entry as ProductLinkOutputItem).productUrl === "string"
        )
    ),
  };

  return parseProductLinksInput(sanitized, baseUrl);
}

export function extractRawProductData(html: string, sourceUrl: string): RawProductData {
  const jsonLdNodes = parseJsonLdBlocks(html);
  const productNode = jsonLdNodes.find((node) => hasJsonLdType(node, "Product"));

  const title = extractTitle(html, productNode);
  const slug = firstNonEmpty(deriveSlug(toStringValue(productNode?.url) ?? ""), deriveSlug(sourceUrl));
  const priceText = extractPriceText(html, productNode);
  const compareAtPriceText = extractComparePriceText(html);
  const { descriptionText, descriptionHtml } = extractDescription(html, productNode);
  const imageUrls = extractImageUrls(html, sourceUrl, productNode);
  const categoryBreadcrumbs = sortedUnique([
    ...extractBreadcrumbsFromJsonLd(jsonLdNodes),
    ...extractBreadcrumbsFromHtml(html),
  ]);
  const brand = extractBrand(productNode);
  const manufacturer = firstNonEmpty(extractManufacturer(html), brand);
  const sku = extractSku(html, productNode);
  const availabilityText = extractAvailability(html, productNode);
  const variants = extractVariants(html);

  return {
    title,
    slug,
    priceText,
    compareAtPriceText,
    descriptionText,
    descriptionHtml,
    images: imageUrls.length > 0 ? imageUrls : undefined,
    imageUrls: imageUrls.length > 0 ? imageUrls : undefined,
    categoryBreadcrumbs: categoryBreadcrumbs.length > 0 ? categoryBreadcrumbs : undefined,
    manufacturer,
    brand,
    sku,
    availabilityText,
    variants: variants.length > 0 ? variants : undefined,
  };
}

export async function run(): Promise<void> {
  await ensureDataDirectories();

  const baseUrl = process.env.SCRAPER_BASE_URL || SCRAPER_DEFAULTS.baseUrl;
  const productLinksPath = join(DATA_DIRECTORIES.raw, "product-links.json");
  const outputPath = join(DATA_DIRECTORIES.raw, "products.json");

  const productLinks = await loadProductLinks(productLinksPath, baseUrl);

  const products: RawProductPage[] = [];
  let succeeded = 0;
  let failed = 0;

  for (let index = 0; index < productLinks.length; index += 1) {
    const item = productLinks[index];
    logger.info("fetching product page", {
      index: index + 1,
      total: productLinks.length,
      sourceUrl: item.productUrl,
    });

    try {
      const response = await requestText(item.productUrl, {
        timeoutMs: SCRAPER_DEFAULTS.timeoutMs,
        retries: SCRAPER_DEFAULTS.retries,
        retryDelayMs: SCRAPER_DEFAULTS.retryDelayMs,
        userAgent: SCRAPER_DEFAULTS.userAgent,
      });

      if (!response.ok) {
        failed += 1;
        products.push({
          sourceUrl: item.productUrl,
          categorySlugs: item.categorySlugs,
          status: "error",
          httpStatus: response.status,
          error: `HTTP ${response.status}`,
        });

        logger.warn("product page returned non-ok status", {
          sourceUrl: item.productUrl,
          status: response.status,
        });

        continue;
      }

      const product = extractRawProductData(response.body, item.productUrl);
      succeeded += 1;

      products.push({
        sourceUrl: item.productUrl,
        categorySlugs: item.categorySlugs,
        status: "ok",
        httpStatus: response.status,
        product,
      });
    } catch (error) {
      failed += 1;

      products.push({
        sourceUrl: item.productUrl,
        categorySlugs: item.categorySlugs,
        status: "error",
        error: error instanceof Error ? error.message : String(error),
      });

      logger.error("product page request failed", {
        sourceUrl: item.productUrl,
        error: toErrorMetadata(error),
      });
    }
  }

  const output: RawProductsOutput = {
    sourceName: SCRAPER_DEFAULTS.sourceName,
    products: products.sort((a, b) => a.sourceUrl.localeCompare(b.sourceUrl)),
    summary: {
      requested: productLinks.length,
      succeeded,
      failed,
    },
  };

  await writeFile(outputPath, stableStringify(output) + "\n", "utf8");

  logger.info("product scraping complete", {
    requested: output.summary.requested,
    succeeded: output.summary.succeeded,
    failed: output.summary.failed,
    outputPath,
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
