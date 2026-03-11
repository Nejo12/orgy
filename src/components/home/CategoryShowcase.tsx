import Link from "next/link";
import Image from "next/image";
import { Category } from "@/types";

interface CategoryShowcaseProps {
  categories: Category[];
}

export default function CategoryShowcase({ categories }: CategoryShowcaseProps) {
  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <section className="bg-concrete-900 py-16">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="font-bebas text-street-white mb-4 text-5xl uppercase md:text-6xl">
            Shop by Category
          </h2>
          <p className="text-concrete-400 mx-auto max-w-2xl text-lg">
            Finde genau das, was du suchst. Von Streetwear bis Accessories.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const categorySlug =
              typeof category.slug === "string" ? category.slug : category.slug.current;
            const categoryImageUrl = category.image?.url || category.image?.asset?.url;

            return (
              <Link
                key={category.id}
                href={`/produkte?category=${categorySlug}`}
                className="group relative block overflow-hidden"
              >
                {/* Image */}
                <div className="bg-street-black relative aspect-square overflow-hidden">
                  {categoryImageUrl ? (
                    <Image
                      src={categoryImageUrl}
                      alt={category.image?.alt || category.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 33vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="text-6xl opacity-20">📦</span>
                    </div>
                  )}

                  {/* Overlay */}
                  <div className="from-street-black via-street-black/50 absolute inset-0 bg-gradient-to-t to-transparent opacity-80 transition-opacity group-hover:opacity-90" />

                  {/* Category Name */}
                  <div className="absolute inset-0 flex items-end p-6">
                    <div>
                      <h3 className="font-bebas text-street-white group-hover:text-street-red mb-2 text-3xl uppercase transition-colors">
                        {category.name}
                      </h3>
                      {category.description && (
                        <p className="text-concrete-400 line-clamp-2 text-sm">
                          {category.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Hover Arrow */}
                  <div className="absolute top-4 right-4 translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100">
                    <span className="text-street-red text-3xl">→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
