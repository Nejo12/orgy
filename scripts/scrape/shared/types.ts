export type LogLevel = "debug" | "info" | "warn" | "error";

export interface ScrapeRunOptions {
  sourceName: string;
  baseUrl: string;
  timeoutMs: number;
  retries: number;
  retryDelayMs: number;
  concurrency: number;
  userAgent: string;
}

export interface HttpRequestOptions {
  headers?: Record<string, string>;
  timeoutMs?: number;
  retries?: number;
  retryDelayMs?: number;
  userAgent?: string;
}

export interface HttpResponse<TBody> {
  url: string;
  status: number;
  ok: boolean;
  body: TBody;
}

export interface CategorySeed {
  id: string;
  slug: string;
  url: string;
  label?: string;
}

export interface CategoryListingProductRef {
  position: number;
  productUrl: string;
  title?: string;
  priceText?: string;
}

export interface RawCategoryPage {
  sourceUrl: string;
  categorySlug: string;
  pageUrl: string;
  pageNumber: number;
  products: CategoryListingProductRef[];
}

export interface CategoryScrapeResult {
  id: string;
  slug: string;
  url: string;
  label: string;
  status: "ok" | "partial" | "error";
  pagesScraped: number;
  productLinkCount: number;
  pageUrls: string[];
  warnings: string[];
}

export interface CategoriesOutput {
  sourceName: string;
  categories: CategoryScrapeResult[];
}

export interface ProductLinkOutputItem {
  productUrl: string;
  categorySlugs: string[];
}

export interface ProductLinksOutput {
  sourceName: string;
  links: ProductLinkOutputItem[];
}

export interface RawProductVariantOption {
  label?: string;
  value: string;
}

export interface RawProductData {
  title?: string;
  slug?: string;
  priceText?: string;
  compareAtPriceText?: string;
  descriptionText?: string;
  descriptionHtml?: string;
  images?: string[];
  imageUrls?: string[];
  categoryBreadcrumbs?: string[];
  manufacturer?: string;
  brand?: string;
  sku?: string;
  availabilityText?: string;
  variants?: RawProductVariantOption[];
}

export interface RawProductPage {
  sourceUrl: string;
  categorySlugs: string[];
  status: "ok" | "error";
  fetchedAt?: string;
  html?: string;
  httpStatus?: number;
  error?: string;
  product?: RawProductData;
}

export interface RawProductsOutput {
  sourceName: string;
  products: RawProductPage[];
  summary: {
    requested: number;
    succeeded: number;
    failed: number;
  };
}

export interface TransformedSanityProduct {
  _id: string;
  _type: "product";
  name: string;
  slug: {
    _type: "slug";
    current: string;
  };
  images: Array<{
    _key: string;
    _type: "image";
    alt?: string;
  }>;
  category: {
    _type: "reference";
    _ref: string;
  };
  price: number;
  compareAtPrice?: number;
  shortDescription?: string;
  description?: Array<{
    _key: string;
    _type: "block";
    style: "normal";
    markDefs: [];
    children: Array<{
      _key: string;
      _type: "span";
      marks: [];
      text: string;
    }>;
  }>;
  variants?: Array<{
    _key: string;
    size?: string;
    color?: string;
    sku?: string;
    stock: number;
    barcode?: string;
  }>;
  featured?: boolean;
  status: "active" | "soldout";
  tags?: string[];
}

export interface TransformedImageCandidate {
  productId: string;
  sourceUrl: string;
  imageUrls: string[];
}

export interface TransformedSanityProductsOutput {
  importSource: string;
  products: TransformedSanityProduct[];
  imageCandidates?: TransformedImageCandidate[];
  summary: {
    total: number;
    transformed: number;
    skipped: number;
  };
  skipped: Array<{
    sourceUrl: string;
    reason: string;
  }>;
}

export interface TransformedSanityProductsResult {
  output: TransformedSanityProductsOutput;
  ndjson: string;
}

export interface LegacySanityProduct {
  _id: string;
  _type: "product";
  name: string;
  slug: {
    _type: "slug";
    current: string;
  };
  categoryKey: string;
  imageUrls: string[];
  price: number;
  compareAtPrice?: number;
  shortDescription?: string;
  descriptionText?: string;
  variants?: Array<{
    size?: string;
    color?: string;
    sku?: string;
    stock: number;
    barcode?: string;
  }>;
  featured: boolean;
  status: "active" | "draft" | "soldout";
  tags?: string[];
}

export interface PipelineManifest {
  stage: "categories" | "products" | "transform" | "import";
  generatedAt: string;
  sourceName: string;
  itemCount: number;
  files: string[];
  warnings: string[];
}

export interface Selectors {
  categories: {
    defaultSeeds: Array<{
      id: string;
      slug: string;
      path: string;
      label: string;
    }>;
  };
  listing: {
    productPathHints: string[];
    categoryPathHints: string[];
    excludedPathHints: string[];
    paginationPathHints: string[];
    labelRegexes: string[];
  };
  product: {
    title: string;
    shortDescription: string;
    description: string;
    price: string;
    compareAtPrice: string;
    imageUrls: string;
    category: string;
    tags: string;
    variantRows: string;
  };
}

export const DATA_DIRECTORIES = {
  raw: "data/raw",
  transformed: "data/transformed",
} as const;

export const SCRAPER_DEFAULTS: ScrapeRunOptions = {
  sourceName: "streetshop.at",
  baseUrl: "https://streetshop.at",
  timeoutMs: 15000,
  retries: 2,
  retryDelayMs: 800,
  concurrency: 3,
  userAgent: "streetshop-migration-bot/1.0 (+one-time-import)",
};
