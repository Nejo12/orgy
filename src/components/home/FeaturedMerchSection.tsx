import Image from "next/image";
import Link from "next/link";
import type { FeaturedMerchProduct, FeaturedMerchSectionData } from "@/data/featuredMerch";
import { formatPrice } from "@/lib/utils/format";
import RevealInView from "./RevealInView";

interface FeaturedMerchSectionProps {
  merch: FeaturedMerchSectionData;
}

const accentClasses: Record<FeaturedMerchProduct["accent"], string> = {
  red: "from-street-red/28 via-street-red/8 to-transparent",
  yellow: "from-street-yellow/22 via-street-yellow/8 to-transparent",
  white: "from-white/18 via-white/6 to-transparent",
};

function MerchCard({
  product,
  featured = false,
}: {
  product: FeaturedMerchProduct;
  featured?: boolean;
}) {
  return (
    <article className="border-concrete-800 bg-concrete-900/82 group relative overflow-hidden border shadow-[0_26px_72px_rgba(0,0,0,0.22)] backdrop-blur-sm transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-white/15 hover:shadow-[0_42px_110px_rgba(0,0,0,0.34)]">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${accentClasses[product.accent]}`}
        aria-hidden
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className={`relative ${featured ? "p-6 md:p-8" : "p-5 md:p-6"}`}>
        <div
          className={`border-concrete-800 bg-street-black/74 relative overflow-hidden border transition-[transform,filter] duration-500 group-hover:scale-[1.015] group-hover:contrast-110 ${
            featured ? "aspect-[4/5] p-5 md:p-6" : "aspect-[5/6] p-3 md:p-4"
          }`}
        >
          <Image
            src={product.artwork.src}
            alt={product.artwork.alt}
            fill
            sizes={
              featured ? "(min-width: 1280px) 34rem, 100vw" : "(min-width: 1280px) 20rem, 100vw"
            }
            className={`object-contain object-center transition-transform duration-500 group-hover:scale-[1.05] ${
              featured ? "p-5 md:p-6" : "p-3 md:p-4"
            }`}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_24%),radial-gradient(circle_at_bottom,_rgba(227,30,36,0.12),_transparent_34%),linear-gradient(180deg,rgba(8,8,8,0.02),rgba(8,8,8,0.18)_34%,rgba(8,8,8,0.86)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),transparent_40%,rgba(255,255,255,0.02)_100%)]" />
          <div className="absolute inset-4 border border-white/10" />
          <div className="absolute right-4 bottom-4 h-[4.5rem] w-[4.5rem] rounded-full border border-white/10 bg-[radial-gradient(circle,_rgba(255,255,255,0.12),_rgba(255,255,255,0.02)_48%,_transparent_54%)] opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="relative flex h-full flex-col justify-between">
            <p className="text-concrete-200 text-xs font-semibold tracking-[0.3em] uppercase">
              {product.artwork.overline}
            </p>
            <span className="bg-street-black/65 text-street-white inline-flex self-start px-3 py-2 text-[11px] font-semibold tracking-[0.3em] uppercase backdrop-blur-sm">
              {product.artwork.title} {product.artwork.subtitle}
            </span>
          </div>
        </div>

        <div className={featured ? "mt-6" : "mt-4"}>
          <p className="text-concrete-500 text-xs font-semibold tracking-[0.3em] uppercase">
            {product.dropLabel}
          </p>
          <div className="mt-2.5 flex items-start justify-between gap-4">
            <div>
              <h3 className="font-bebas text-street-white text-[2.2rem] leading-[0.9] uppercase md:text-[2.8rem]">
                {product.name}
              </h3>
              <p className="text-concrete-300 mt-2.5 max-w-xl text-sm leading-relaxed md:text-base">
                {product.supportingCopy}
              </p>
            </div>
            <p className="font-bebas text-street-white shrink-0 text-[2.2rem] uppercase md:text-[2.7rem]">
              {formatPrice(product.price)}
            </p>
          </div>

          <div className="mt-4">
            <Link
              href={product.href}
              className="border-street-red/90 bg-street-red text-street-white hover:bg-street-red/90 inline-flex min-w-[172px] items-center justify-center border px-6 py-4 text-[11px] font-bold tracking-[0.28em] uppercase transition-[background-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(227,30,36,0.24)]"
            >
              {product.ctaLabel}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedMerchSection({ merch }: FeaturedMerchSectionProps) {
  const [leadProduct, ...secondaryProducts] = merch.products;

  if (!leadProduct) {
    return null;
  }

  return (
    <section
      id="featured-merch"
      aria-labelledby="featured-merch-heading"
      className="bg-street-black relative scroll-mt-28 overflow-hidden border-t border-white/6 py-16 md:py-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(227,30,36,0.14),_transparent_34%),radial-gradient(circle_at_top_right,_rgba(255,198,0,0.08),_transparent_30%),linear-gradient(180deg,_rgba(18,18,18,0.94),_rgba(10,10,10,1))]" />

      <RevealInView className="relative container mx-auto px-4" delay={0.04}>
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-street-red mb-3 text-sm font-semibold tracking-[0.35em] uppercase">
              {merch.sectionLabel}
            </p>
            <h2
              id="featured-merch-heading"
              className="font-bebas text-street-white text-5xl leading-[0.88] uppercase md:text-[4.8rem]"
            >
              {merch.heading}
            </h2>
            <p className="text-concrete-300 mt-4 max-w-[40rem] text-lg leading-relaxed">
              {merch.supportingCopy}
            </p>
          </div>

          <div className="border-concrete-800 bg-concrete-950/66 flex flex-col gap-4 border px-5 py-5 shadow-[0_24px_70px_rgba(0,0,0,0.2)] backdrop-blur-sm md:max-w-sm">
            <p className="text-concrete-500 text-[11px] font-semibold tracking-[0.32em] uppercase">
              Curated Drop Layout
            </p>
            <p className="text-concrete-300 text-sm leading-relaxed">
              A featured lead piece plus supporting products keeps the merch read closer to an
              artist drop than a standard catalog.
            </p>
            <Link
              href="/produkte"
              className="border-concrete-700 text-street-white bg-street-black/30 inline-flex min-w-[188px] items-center justify-center border px-6 py-4 text-[11px] font-bold tracking-[0.28em] uppercase transition-[border-color,color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/5"
            >
              Shop All Merch
            </Link>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)]">
          <MerchCard product={leadProduct} featured />
          <div className="grid gap-5">
            {secondaryProducts.map((product) => (
              <MerchCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </RevealInView>
    </section>
  );
}
