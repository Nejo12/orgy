import { Suspense } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Zap, TruckIcon } from "lucide-react";
import { HeroSlider, FeaturedProducts, CategoryShowcase } from "@/components/home";
import { client } from "@/lib/sanity/client";
import { featuredProductsQuery, categoriesQuery, homepageQuery } from "@/lib/sanity/queries";
import { Product, Category } from "@/types";

interface Homepage {
  heroSlides?: Array<{
    image: {
      url: string;
      alt: string;
    };
    title: string;
    subtitle?: string;
    ctaText?: string;
    ctaLink?: string;
  }>;
  featuredCategories?: string[];
  featuredProducts?: string[];
}

async function getHomepageData(): Promise<Homepage | null> {
  const data = await client.fetch<Homepage | null>(homepageQuery);
  return data;
}

async function getFeaturedProducts(): Promise<Product[]> {
  const products = await client.fetch<Product[]>(featuredProductsQuery, { limit: 8 });
  return products;
}

async function getCategories(): Promise<Category[]> {
  const categories = await client.fetch<Category[]>(categoriesQuery, { limit: 6 });
  return categories;
}

export default async function HomePage() {
  const [homepageData, featuredProducts, categories] = await Promise.all([
    getHomepageData(),
    getFeaturedProducts(),
    getCategories(),
  ]);

  // Default hero slides if no CMS data
  const defaultHeroSlides = [
    {
      image: {
        url: "/images/hero-placeholder.jpg",
        alt: "Streetshop.at Hero",
      },
      title: "STREETSHOP.AT",
      subtitle: "Official King Orgasmus Merch",
      ctaText: "Jetzt Shoppen",
      ctaLink: "/produkte",
    },
  ];

  const heroSlides =
    homepageData?.heroSlides && homepageData.heroSlides.length > 0
      ? homepageData.heroSlides
      : defaultHeroSlides;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Suspense fallback={<HeroSkeleton />}>
        <HeroSlider slides={heroSlides} />
      </Suspense>

      {/* Features Section */}
      <section className="bg-concrete-900 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="border-concrete-700 hover:border-street-red border-2 p-6 text-center transition-colors">
              <TruckIcon className="text-street-red mx-auto mb-4" size={48} />
              <h3 className="font-bebas text-street-white mb-2 text-2xl">Kostenloser Versand</h3>
              <p className="text-concrete-400">Ab €50 Bestellwert innerhalb Österreichs</p>
            </div>

            <div className="border-concrete-700 hover:border-street-red border-2 p-6 text-center transition-colors">
              <ShoppingBag className="text-street-red mx-auto mb-4" size={48} />
              <h3 className="font-bebas text-street-white mb-2 text-2xl">Sichere Bezahlung</h3>
              <p className="text-concrete-400">Stripe, Apple Pay, Google Pay, Klarna</p>
            </div>

            <div className="border-concrete-700 hover:border-street-red border-2 p-6 text-center transition-colors">
              <Zap className="text-street-red mx-auto mb-4" size={48} />
              <h3 className="font-bebas text-street-white mb-2 text-2xl">Limitierte Drops</h3>
              <p className="text-concrete-400">Exklusive Releases & Special Editions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Showcase */}
      {categories.length > 0 && (
        <Suspense fallback={<CategorySkeleton />}>
          <CategoryShowcase categories={categories} />
        </Suspense>
      )}

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="bg-street-black py-16">
          <Suspense fallback={<ProductsSkeleton />}>
            <FeaturedProducts products={featuredProducts} />
          </Suspense>
        </section>
      )}
    </div>
  );
}

// Loading Skeletons
function HeroSkeleton() {
  return <div className="bg-concrete-800 h-[80vh] w-full animate-pulse" />;
}

function CategorySkeleton() {
  return (
    <section className="bg-concrete-900 py-16">
      <div className="container mx-auto px-4">
        <div className="bg-concrete-800 mx-auto mb-12 h-12 w-64 animate-pulse" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-concrete-800 aspect-square animate-pulse" />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductsSkeleton() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="bg-concrete-800 mx-auto mb-12 h-12 w-64 animate-pulse" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="bg-concrete-900 overflow-hidden">
              <div className="bg-concrete-800 aspect-square animate-pulse" />
              <div className="space-y-3 p-4">
                <div className="bg-concrete-800 h-6 w-3/4 animate-pulse" />
                <div className="bg-concrete-800 h-6 w-24 animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Metadata
export const metadata = {
  title: "Streetshop.at | Official King Orgasmus Merch Store",
  description:
    "Authentische Street Culture aus Österreich. Der offizielle Merch Store von King Orgasmus. Exklusive Streetwear, Caps, Hoodies und mehr.",
  openGraph: {
    title: "Streetshop.at | Official King Orgasmus Merch Store",
    description:
      "Authentische Street Culture aus Österreich. Der offizielle Merch Store von King Orgasmus.",
    type: "website",
  },
};
