import { Suspense } from "react";
import { ProductGrid, ProductFilters, ProductSortWrapper } from "@/components/product";
import { CATEGORIES } from "@/lib/constants";
import { authenticatedClient } from "@/lib/sanity/client";
import { Product, ProductListingParams, type ProductSortOption } from "@/types";

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    sizes?: string;
    colors?: string;
    tags?: string;
    inStock?: string;
    onSale?: string;
    sort?: string;
    page?: string;
  }>;
}

const productSortOptions: ProductSortOption[] = [
  "newest",
  "price-asc",
  "price-desc",
  "name-asc",
  "name-desc",
  "bestseller",
];

function isProductSortOption(value: string | undefined): value is ProductSortOption {
  if (!value) return false;
  return productSortOptions.includes(value as ProductSortOption);
}

async function getProducts(params: ProductListingParams): Promise<Product[]> {
  const { filters, sort = "newest" } = params;

  const queryParams: Record<string, unknown> = {};

  // Build filter conditions
  const conditions: string[] = ['_type == "product"', 'coalesce(status, "active") == "active"'];

  if (filters?.category) {
    const normalizedCategory = filters.category.trim().toLowerCase();
    const categoryConfig = CATEGORIES.find(
      (category) => category.slug === normalizedCategory || category.id === normalizedCategory
    );
    const fallbackCategoryLabel =
      categoryConfig?.name ??
      `${normalizedCategory.charAt(0).toUpperCase()}${normalizedCategory.slice(1)}`;

    const supportsTagFallback = normalizedCategory === "musik";
    conditions.push(
      supportsTagFallback
        ? `(
            category->slug.current == $categorySlug ||
            lower(category->name) == $categorySlug ||
            $categoryLabel in coalesce(tags, [])
          )`
        : `(
            category->slug.current == $categorySlug ||
            lower(category->name) == $categorySlug
          )`
    );
    queryParams.categorySlug = normalizedCategory;
    queryParams.categoryLabel = fallbackCategoryLabel;
  }

  if (filters?.minPrice !== undefined) {
    conditions.push("price >= $minPrice");
    queryParams.minPrice = filters.minPrice;
  }

  if (filters?.maxPrice !== undefined) {
    conditions.push("price <= $maxPrice");
    queryParams.maxPrice = filters.maxPrice;
  }

  if (filters?.inStock) {
    conditions.push("count(coalesce(variants, [])[stock > 0]) > 0");
  }

  if (filters?.onSale) {
    conditions.push("defined(compareAtPrice) && compareAtPrice > price");
  }

  if (filters?.tags && filters.tags.length > 0) {
    conditions.push("count((tags[])[@ in $tags]) > 0");
    queryParams.tags = filters.tags;
  }

  if (filters?.sizes && filters.sizes.length > 0) {
    conditions.push("count(coalesce(variants, [])[size in $sizes && stock > 0]) > 0");
    queryParams.sizes = filters.sizes;
  }

  if (filters?.colors && filters.colors.length > 0) {
    conditions.push("count(coalesce(variants, [])[color in $colors && stock > 0]) > 0");
    queryParams.colors = filters.colors;
  }

  let orderBy = "_createdAt desc";
  switch (sort) {
    case "price-asc":
      orderBy = "price asc";
      break;
    case "price-desc":
      orderBy = "price desc";
      break;
    case "name-asc":
      orderBy = "coalesce(name, title) asc";
      break;
    case "name-desc":
      orderBy = "coalesce(name, title) desc";
      break;
    case "bestseller":
      orderBy = "coalesce(featured, false) desc, _createdAt desc";
      break;
    case "newest":
    default:
      orderBy = "_createdAt desc";
      break;
  }

  const query = `*[
    ${conditions.join(" && ")}
  ] | order(${orderBy}) {
    "id": _id,
    "name": coalesce(name, title),
    "slug": slug.current,
    "images": coalesce(images, [])[]{
      "url": coalesce(asset->url, sourceUrl),
      "alt": alt
    },
    price,
    compareAtPrice,
    shortDescription,
    "category": category->{
      "id": _id,
      name,
      "slug": slug.current
    },
    "variants": coalesce(variants, [])[]{
      "id": coalesce(_key, sku),
      size,
      color,
      sku,
      stock,
      barcode
    },
    featured,
    status,
    "tags": coalesce(tags, [])
  }`;

  const products = await authenticatedClient.fetch<Product[]>(query, queryParams);
  return products;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;

  // Parse search params into filters
  const sort: ProductSortOption = isProductSortOption(params.sort) ? params.sort : "newest";
  const filters: ProductListingParams = {
    sort,
    filters: {
      category: params.category,
      minPrice: params.minPrice ? parseFloat(params.minPrice) : undefined,
      maxPrice: params.maxPrice ? parseFloat(params.maxPrice) : undefined,
      sizes: params.sizes ? params.sizes.split(",") : undefined,
      colors: params.colors ? params.colors.split(",") : undefined,
      tags: params.tags ? params.tags.split(",") : undefined,
      inStock: params.inStock === "true",
      onSale: params.onSale === "true",
    },
  };

  const products = await getProducts(filters);

  return (
    <div className="bg-street-black min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-bebas text-street-white mb-2 text-5xl uppercase md:text-6xl">
            Alle Produkte
          </h1>
          <p className="text-concrete-400 text-lg">
            {products.length} {products.length === 1 ? "Produkt" : "Produkte"} gefunden
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Filters Sidebar */}
          <aside>
            <Suspense fallback={<FiltersSkeleton />}>
              <ProductFilters categories={CATEGORIES.map((c) => ({ id: c.id, name: c.name }))} />
            </Suspense>
          </aside>

          {/* Products Grid */}
          <main>
            {/* Sort & Results */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-concrete-400 text-sm">
                {products.length > 0
                  ? `${products.length} ${products.length === 1 ? "Ergebnis" : "Ergebnisse"}`
                  : "Keine Ergebnisse"}
              </p>
              <ProductSortWrapper currentSort={filters.sort || "newest"} />
            </div>

            {/* Products */}
            <Suspense fallback={<GridSkeleton />}>
              {products.length > 0 ? <ProductGrid products={products} /> : <EmptyState />}
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  );
}

// Empty State Component
function EmptyState() {
  return (
    <div className="bg-concrete-900 flex min-h-[400px] flex-col items-center justify-center p-12 text-center">
      <div className="mb-4 text-6xl">🛹</div>
      <h3 className="font-bebas text-street-white mb-2 text-3xl uppercase">
        Keine Produkte gefunden
      </h3>
      <p className="text-concrete-400 mb-6 max-w-md">
        Es wurden keine Produkte gefunden, die deinen Filterkriterien entsprechen. Versuche es mit
        anderen Filtern.
      </p>
      <a
        href="/produkte"
        className="bg-street-red hover:bg-street-red/90 text-street-white px-6 py-3 font-bold uppercase transition-colors"
      >
        Alle Filter zurücksetzen
      </a>
    </div>
  );
}

// Loading Skeletons
function FiltersSkeleton() {
  return (
    <div className="bg-concrete-900 space-y-6 p-6">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="space-y-3">
          <div className="bg-concrete-800 h-5 w-24 animate-pulse" />
          <div className="bg-concrete-800 h-10 w-full animate-pulse" />
        </div>
      ))}
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="bg-concrete-900 overflow-hidden">
          <div className="bg-concrete-800 aspect-square w-full animate-pulse" />
          <div className="space-y-3 p-4">
            <div className="bg-concrete-800 h-4 w-20 animate-pulse" />
            <div className="bg-concrete-800 h-6 w-3/4 animate-pulse" />
            <div className="bg-concrete-800 h-4 w-full animate-pulse" />
            <div className="bg-concrete-800 h-6 w-24 animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}

// Metadata
export const metadata = {
  title: "Alle Produkte | Streetshop.at",
  description:
    "Entdecke die komplette Kollektion von King Orgasmus - Streetwear, Caps, Hoodies und mehr. Premium Street Fashion aus Wien.",
};
