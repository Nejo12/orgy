import Link from "next/link";
import { ProductGrid } from "@/components/product";
import { Product } from "@/types";

interface FeaturedProductsProps {
  products: Product[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="font-bebas text-street-white mb-4 text-5xl uppercase md:text-6xl">
            Featured Drops
          </h2>
          <p className="text-concrete-400 mx-auto max-w-2xl text-lg">
            Die heißesten Teile aus unserer aktuellen Kollektion. Limitiert und exklusiv.
          </p>
        </div>

        {/* Products Grid */}
        <ProductGrid products={products} />

        {/* View All Link */}
        <div className="mt-12 text-center">
          <Link
            href="/produkte"
            className="bg-street-red hover:bg-street-red/90 text-street-white inline-block px-8 py-4 font-bold uppercase transition-colors"
          >
            Alle Produkte ansehen
          </Link>
        </div>
      </div>
    </section>
  );
}
