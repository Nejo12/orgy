import { writeFile } from "node:fs/promises";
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
  extractCategoryLabel,
  extractAnchorHrefs,
  getDefaultCategorySeeds,
  isExcludedPath,
  isLikelyCategoryPath,
  isLikelyPaginationUrl,
  isLikelyProductPath,
} from "./shared/selectors";
import {
  DATA_DIRECTORIES,
  SCRAPER_DEFAULTS,
  type CategoriesOutput,
  type CategoryScrapeResult,
  type ProductLinksOutput,
  type ProductLinkOutputItem,
  type CategorySeed,
} from "./shared/types";

const logger = createLogger("scrape:fetch-category-pages");
const MAX_PAGES_PER_CATEGORY = Number.parseInt(process.env.SCRAPER_MAX_CATEGORY_PAGES ?? "20", 10);

export interface CategoryPageExtraction {
  label?: string;
  productLinks: string[];
  paginationLinks: string[];
}

function isCategoryProductUrl(url: URL): boolean {
  return url.pathname !== "/" && url.searchParams.has("c");
}

function normalizePaginationUrl(urlValue: string): string {
  try {
    const parsed = new URL(urlValue);
    parsed.hash = "";
    if (parsed.pathname !== "/" && !parsed.pathname.endsWith("/")) {
      parsed.pathname = `${parsed.pathname}/`;
    }
    return parsed.toString();
  } catch {
    return urlValue.trim();
  }
}

export function extractCategoryPageData(
  html: string,
  currentPageUrl: string,
  baseUrl: string
): CategoryPageExtraction {
  const anchors = extractAnchorHrefs(html);
  const baseHost = new URL(baseUrl).hostname;
  const currentPageComparable = normalizePaginationUrl(toAbsoluteUrl(baseUrl, currentPageUrl));
  const productLinks = new Set<string>();
  const paginationLinks = new Set<string>();

  for (const href of anchors) {
    const absoluteUrl = toAbsoluteUrl(baseUrl, href);

    let parsed: URL;
    try {
      parsed = new URL(absoluteUrl);
    } catch {
      continue;
    }

    if (parsed.hostname !== baseHost) {
      continue;
    }

    if (isExcludedPath(parsed.pathname)) {
      continue;
    }

    const canonicalUrl = canonicalizeUrl(parsed.toString());

    if (isLikelyProductPath(parsed.pathname) || isCategoryProductUrl(parsed)) {
      productLinks.add(canonicalUrl);
      continue;
    }

    if (isLikelyCategoryPath(parsed.pathname) && isLikelyPaginationUrl(parsed)) {
      paginationLinks.add(normalizePaginationUrl(parsed.toString()));
    }
  }

  const label = extractCategoryLabel(html);

  return {
    label,
    productLinks: sortedUnique(Array.from(productLinks)),
    paginationLinks: sortedUnique(
      Array.from(paginationLinks).filter((url) => url !== currentPageComparable)
    ),
  };
}

async function scrapeCategory(
  category: CategorySeed,
  baseUrl: string
): Promise<{ result: CategoryScrapeResult; productLinks: string[] }> {
  const queue: string[] = [normalizePaginationUrl(category.url)];
  const visited = new Set<string>();
  const productLinks = new Set<string>();
  const pageUrls: string[] = [];
  const warnings: string[] = [];
  let resolvedLabel = category.label ?? category.slug;

  while (queue.length > 0 && visited.size < MAX_PAGES_PER_CATEGORY) {
    const pageUrl = queue.shift();
    if (!pageUrl || visited.has(pageUrl)) {
      continue;
    }

    visited.add(pageUrl);
    pageUrls.push(pageUrl);

    logger.info("fetching category page", {
      category: category.slug,
      pageUrl,
      pageNumber: visited.size,
    });

    try {
      const response = await requestText(pageUrl, {
        timeoutMs: SCRAPER_DEFAULTS.timeoutMs,
        retries: SCRAPER_DEFAULTS.retries,
        retryDelayMs: SCRAPER_DEFAULTS.retryDelayMs,
        userAgent: SCRAPER_DEFAULTS.userAgent,
      });

      if (!response.ok) {
        warnings.push(`HTTP ${response.status} for ${pageUrl}`);
        logger.warn("category page returned non-ok status", {
          category: category.slug,
          pageUrl,
          status: response.status,
        });
        continue;
      }

      const extracted = extractCategoryPageData(response.body, pageUrl, baseUrl);
      logger.info("category page extracted", {
        category: category.slug,
        pageUrl,
        responseStatus: response.status,
        productLinksFound: extracted.productLinks.length,
        paginationLinksFound: extracted.paginationLinks.length,
      });

      if (extracted.label) {
        resolvedLabel = normalizeWhitespace(extracted.label);
      }

      for (const link of extracted.productLinks) {
        productLinks.add(link);
      }

      for (const nextPageLink of extracted.paginationLinks) {
        if (!visited.has(nextPageLink) && !queue.includes(nextPageLink)) {
          queue.push(nextPageLink);
        }
      }

      queue.sort((a, b) => a.localeCompare(b));
    } catch (error) {
      warnings.push(`Request failed for ${pageUrl}`);
      logger.warn("category page fetch failed", {
        category: category.slug,
        pageUrl,
        error: toErrorMetadata(error),
      });
    }
  }

  const status: CategoryScrapeResult["status"] =
    pageUrls.length === 0 ? "error" : warnings.length > 0 ? "partial" : "ok";

  return {
    result: {
      id: category.id,
      slug: category.slug,
      url: canonicalizeUrl(category.url),
      label: resolvedLabel,
      status,
      pagesScraped: pageUrls.length,
      productLinkCount: productLinks.size,
      pageUrls: sortedUnique(pageUrls),
      warnings: sortedUnique(warnings),
    },
    productLinks: sortedUnique(Array.from(productLinks)),
  };
}

export async function run(): Promise<void> {
  await ensureDataDirectories();

  const baseUrl = process.env.SCRAPER_BASE_URL || SCRAPER_DEFAULTS.baseUrl;
  const categories = getDefaultCategorySeeds(baseUrl).sort((a, b) => a.slug.localeCompare(b.slug));

  const categoryResults: CategoryScrapeResult[] = [];
  const productLinkMap = new Map<string, Set<string>>();

  for (const category of categories) {
    const { result, productLinks } = await scrapeCategory(category, baseUrl);
    categoryResults.push(result);

    for (const productUrl of productLinks) {
      const existing = productLinkMap.get(productUrl) ?? new Set<string>();
      existing.add(category.slug);
      productLinkMap.set(productUrl, existing);
    }
  }

  const mergedProductLinks: ProductLinkOutputItem[] = Array.from(productLinkMap.entries())
    .map(([productUrl, categorySlugs]) => ({
      productUrl,
      categorySlugs: sortedUnique(Array.from(categorySlugs)),
    }))
    .sort((a, b) => a.productUrl.localeCompare(b.productUrl));

  const categoriesOutput: CategoriesOutput = {
    sourceName: SCRAPER_DEFAULTS.sourceName,
    categories: categoryResults.sort((a, b) => a.slug.localeCompare(b.slug)),
  };

  const productLinksOutput: ProductLinksOutput = {
    sourceName: SCRAPER_DEFAULTS.sourceName,
    links: mergedProductLinks,
  };

  const categoriesPath = join(DATA_DIRECTORIES.raw, "categories.json");
  const productLinksPath = join(DATA_DIRECTORIES.raw, "product-links.json");

  await writeFile(categoriesPath, stableStringify(categoriesOutput) + "\n", "utf8");
  await writeFile(productLinksPath, stableStringify(productLinksOutput) + "\n", "utf8");

  logger.info("category scraping complete", {
    categories: categoryResults.length,
    productLinks: mergedProductLinks.length,
    output: {
      categoriesPath,
      productLinksPath,
    },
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
