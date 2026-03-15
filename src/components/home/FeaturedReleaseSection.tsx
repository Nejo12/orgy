import Image from "next/image";
import Link from "next/link";
import type { FeaturedRelease, ReleaseAction } from "@/data/featuredRelease";
import RevealInView from "./RevealInView";

interface FeaturedReleaseSectionProps {
  release: FeaturedRelease;
}

const actionClasses: Record<ReleaseAction["variant"], string> = {
  primary:
    "border-street-red/90 bg-street-red text-street-white hover:bg-street-red/90 shadow-[0_18px_42px_rgba(227,30,36,0.24)] border",
  secondary:
    "bg-street-yellow text-street-black hover:bg-street-yellow/90 shadow-[0_16px_36px_rgba(255,198,0,0.18)]",
  ghost:
    "border-concrete-700 text-street-white hover:border-white/20 hover:bg-white/5 border bg-street-black/30",
};

export default function FeaturedReleaseSection({ release }: FeaturedReleaseSectionProps) {
  return (
    <section
      id="featured-release"
      aria-labelledby="featured-release-heading"
      className="bg-concrete-950 relative scroll-mt-28 overflow-hidden border-t border-white/6 py-16 md:py-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,198,0,0.08),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(227,30,36,0.16),_transparent_36%),linear-gradient(180deg,_rgba(24,24,24,0.96),_rgba(14,14,14,1))]" />

      <RevealInView className="relative container mx-auto px-4" delay={0.05}>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="relative mx-auto w-full max-w-[31rem]">
            <div className="border-concrete-800 from-concrete-900 to-street-black relative aspect-square overflow-hidden border bg-gradient-to-br p-5 shadow-[0_42px_120px_rgba(0,0,0,0.62)] transition-transform duration-300 hover:-translate-y-1">
              <Image
                src={release.artwork.src ?? "/artist-assets/releases/featured-release-eros.jpg"}
                alt={release.artwork.alt}
                fill
                priority
                sizes="(min-width: 1024px) 38rem, 92vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_24%),radial-gradient(circle_at_bottom,_rgba(227,30,36,0.12),_transparent_32%),linear-gradient(180deg,rgba(8,8,8,0.08),rgba(8,8,8,0.22)_36%,rgba(8,8,8,0.84)_100%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(227,30,36,0.22),transparent_38%,rgba(255,198,0,0.14)_100%)]" />
              <div className="absolute inset-4 border border-white/10" />
              <div className="absolute inset-x-5 top-5 h-px bg-gradient-to-r from-transparent via-white/16 to-transparent" />
              <div className="absolute top-5 left-5">
                <span className="bg-street-yellow text-street-black inline-flex px-3 py-1 text-xs font-bold tracking-[0.3em] uppercase">
                  {release.artwork.stamp}
                </span>
              </div>
              <div className="absolute right-5 bottom-5 h-24 w-24 rounded-full border border-white/10 bg-[radial-gradient(circle,_rgba(255,255,255,0.14),_rgba(255,255,255,0.02)_48%,_transparent_52%)]" />

              <div className="relative flex h-full flex-col justify-end">
                <div className="border-concrete-800 bg-street-black/64 max-w-[18rem] border p-4 shadow-[0_18px_48px_rgba(0,0,0,0.24)] backdrop-blur-sm">
                  <p className="text-concrete-400 mb-2 text-xs font-semibold tracking-[0.4em] uppercase">
                    {release.format}
                  </p>
                  <p className="font-bebas text-street-white text-4xl leading-[0.9] uppercase md:text-5xl">
                    {release.title}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-2xl">
            <p className="text-street-yellow mb-3 text-sm font-semibold tracking-[0.35em] uppercase">
              {release.sectionLabel}
            </p>
            <h2
              id="featured-release-heading"
              className="font-bebas text-street-white text-5xl leading-[0.88] uppercase md:text-[4.8rem]"
            >
              {release.title}
            </h2>
            <p className="text-concrete-500 mt-3 text-sm tracking-[0.28em] uppercase">
              {release.releaseNote}
            </p>
            <p className="text-concrete-300 mt-5 max-w-[41rem] text-lg leading-relaxed">
              {release.supportingCopy}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="border-concrete-800 bg-street-black/46 border px-5 py-5 shadow-[0_20px_56px_rgba(0,0,0,0.16)]">
                <p className="text-concrete-500 text-xs font-semibold tracking-[0.35em] uppercase">
                  Positioning
                </p>
                <p className="text-street-white mt-2 text-lg leading-snug">
                  Music, merch, and visuals aligned
                </p>
              </div>
              <div className="border-concrete-800 bg-street-black/46 border px-5 py-5 shadow-[0_20px_56px_rgba(0,0,0,0.16)]">
                <p className="text-concrete-500 text-xs font-semibold tracking-[0.35em] uppercase">
                  Demo Role
                </p>
                <p className="text-street-white mt-2 text-lg leading-snug">
                  Turns the homepage into an active release cycle
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {release.actions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className={`${actionClasses[action.variant]} inline-flex min-w-[188px] items-center justify-center px-6 py-4 text-[11px] font-bold tracking-[0.28em] uppercase transition-[background-color,border-color,color,transform,box-shadow] duration-300 hover:-translate-y-0.5`}
                >
                  {action.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </RevealInView>
    </section>
  );
}
