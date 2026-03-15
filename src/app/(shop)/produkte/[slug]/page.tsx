import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ProductGallery, ProductGrid } from "@/components/product";
import { client } from "@/lib/sanity/client";
import { productQuery, relatedProductsQuery } from "@/lib/sanity/queries";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import ProductDetailClient from "./ProductDetailClient";
import { getProductStockState } from "./stock";

type ProductCategory = NonNullable<Product["category"]>;
type CategoryReference = Extract<ProductCategory, { _ref: string; _type: "reference" }>;
type CategoryDocument = Exclude<ProductCategory, CategoryReference>;

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

function isCategoryReference(category: Product["category"]): category is CategoryReference {
  return Boolean(category && "_ref" in category);
}

function getCategorySlug(category: CategoryDocument): string {
  return typeof category.slug === "string" ? category.slug : category.slug.current;
}

async function getProduct(slug: string): Promise<Product | null> {
  const product = await client.fetch<Product | null>(productQuery, { slug });
  return product;
}

async function getRelatedProducts(
  categoryId: string | undefined,
  currentProductId: string
): Promise<Product[]> {
  if (!categoryId) {
    return [];
  }

  const products = await client.fetch<Product[]>(relatedProductsQuery, {
    categoryId,
    currentProductId,
  });
  return products;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  const categoryId = isCategoryReference(product.category)
    ? product.category._ref
    : product.category?.id;
  const category =
    product.category && !isCategoryReference(product.category) ? product.category : undefined;
  const relatedProducts = await getRelatedProducts(categoryId, product.id);

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;

  const { hasVariantStock, totalStock, isOutOfStock } = getProductStockState(product);
  const longDescription =
    product.description && product.description !== product.shortDescription
      ? product.description
      : null;

  return (
    <div className="bg-street-black min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <nav className="mb-8 flex items-center gap-2 text-sm">
          <Link href="/" className="text-concrete-400 hover:text-street-white transition-colors">
            Home
          </Link>
          <ChevronRight size={16} className="text-concrete-600" />
          <Link
            href="/produkte"
            className="text-concrete-400 hover:text-street-white transition-colors"
          >
            Produkte
          </Link>
          <ChevronRight size={16} className="text-concrete-600" />
          {category && (
            <>
              <Link
                href={`/produkte?category=${getCategorySlug(category)}`}
                className="text-concrete-400 hover:text-street-white transition-colors"
              >
                {category.name}
              </Link>
              <ChevronRight size={16} className="text-concrete-600" />
            </>
          )}
          <span className="text-street-white">{product.name}</span>
        </nav>

        {/* Main Product Section */}
        <div className="mb-16 grid gap-8 lg:grid-cols-2">
          {/* Left: Image Gallery */}
          <div>
            <Suspense fallback={<GallerySkeleton />}>
              <ProductGallery images={product.images} productName={product.name} />
            </Suspense>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col">
            {/* Category */}
            {category && (
              <Link
                href={`/produkte?category=${getCategorySlug(category)}`}
                className="text-concrete-400 hover:text-street-red mb-2 inline-block text-sm tracking-wider uppercase transition-colors"
              >
                {category.name}
              </Link>
            )}

            {/* Product Name */}
            <h1 className="font-bebas text-street-white mb-4 text-4xl uppercase md:text-5xl">
              {product.name}
            </h1>

            {/* Short Description */}
            {product.shortDescription && (
              <p className="text-concrete-300 mb-6 text-lg leading-relaxed">
                {product.shortDescription}
              </p>
            )}

            {/* Price */}
            <div className="mb-6 flex items-baseline gap-3">
              <span className="text-street-white text-3xl font-bold">
                {formatPrice(product.price)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-concrete-500 text-xl line-through">
                    {formatPrice(product.compareAtPrice!)}
                  </span>
                  <span className="bg-street-red text-street-white px-3 py-1 text-sm font-bold uppercase">
                    -{discountPercentage}% Rabatt
                  </span>
                </>
              )}
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              {isOutOfStock ? (
                <span className="text-street-red text-sm font-bold uppercase">⚠ Ausverkauft</span>
              ) : hasVariantStock && totalStock !== null && totalStock <= 5 ? (
                <span className="text-street-yellow text-sm font-bold uppercase">
                  ⚠ Nur noch {totalStock} auf Lager
                </span>
              ) : (
                <span className="text-sm font-bold text-green-500 uppercase">✓ Auf Lager</span>
              )}
            </div>

            {/* Variant Selector, Quantity, and Add to Cart */}
            <ProductDetailClient
              product={product}
              variants={product.variants ?? []}
              hasVariantStock={hasVariantStock}
              totalStock={totalStock}
              isOutOfStock={isOutOfStock}
            />

            {/* Features/Trust Badges */}
            <div className="bg-concrete-900 space-y-3 p-6">
              <div className="flex items-center gap-3">
                <span className="text-street-yellow text-2xl">🚚</span>
                <div>
                  <p className="text-street-white text-sm font-bold">Kostenloser Versand</p>
                  <p className="text-concrete-400 text-xs">Ab €50 Bestellwert</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-street-yellow text-2xl">↩</span>
                <div>
                  <p className="text-street-white text-sm font-bold">30 Tage Rückgaberecht</p>
                  <p className="text-concrete-400 text-xs">Kostenlose Rücksendung</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-street-yellow text-2xl">✓</span>
                <div>
                  <p className="text-street-white text-sm font-bold">Sichere Zahlung</p>
                  <p className="text-concrete-400 text-xs">SSL-verschlüsselt</p>
                </div>
              </div>
            </div>

            {/* Tags */}
            {product.tags && product.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/produkte?tags=${tag}`}
                    className="bg-concrete-800 text-concrete-300 hover:bg-street-red hover:text-street-white px-3 py-1 text-xs uppercase transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Product Description */}
        {longDescription && (
          <div className="bg-concrete-900 mb-16 p-8">
            <h2 className="font-bebas text-street-white mb-4 text-3xl uppercase">
              Produktbeschreibung
            </h2>
            <div className="text-concrete-300 prose prose-invert max-w-none leading-relaxed">
              {longDescription.split("\n").map((paragraph, i) => (
                <p key={i} className="mb-4">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-bebas text-street-white mb-6 text-4xl uppercase">
              Das könnte dir auch gefallen
            </h2>
            <Suspense fallback={<GridSkeleton />}>
              <ProductGrid products={relatedProducts} />
            </Suspense>
          </div>
        )}
      </div>
    </div>
  );
}

// Loading Skeletons
function GallerySkeleton() {
  return (
    <div className="space-y-4">
      <div className="bg-concrete-800 aspect-square w-full animate-pulse" />
      <div className="grid grid-cols-4 gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-concrete-800 aspect-square animate-pulse" />
        ))}
      </div>
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="bg-concrete-900 overflow-hidden">
          <div className="bg-concrete-800 aspect-square w-full animate-pulse" />
          <div className="space-y-3 p-4">
            <div className="bg-concrete-800 h-6 w-3/4 animate-pulse" />
            <div className="bg-concrete-800 h-6 w-24 animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}

// Generate static params for SSG
export async function generateStaticParams() {
  const products = await client.fetch<Array<{ slug: { current: string } }>>(
    '*[_type == "product" && defined(slug.current)]{slug}'
  );

  return products.map((product) => ({
    slug: product.slug.current,
  }));
}

// Generate metadata
export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return {
      title: "Produkt nicht gefunden",
    };
  }

  const title = product.seo?.title || `${product.name} | Streetshop.at`;
  const description =
    product.seo?.description ||
    product.shortDescription ||
    `${product.name} - Premium Streetwear von King Orgasmus. Jetzt bei Streetshop.at kaufen.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: product.images[0]?.url ? [{ url: product.images[0].url }] : [],
    },
  };
}
