import Link from "next/link";
import type { FeaturedRelease, ReleaseAction } from "@/data/featuredRelease";

interface FeaturedReleaseSectionProps {
  release: FeaturedRelease;
}

const actionClasses: Record<ReleaseAction["variant"], string> = {
  primary:
    "bg-street-red text-street-white hover:bg-street-red/90 shadow-[0_12px_30px_rgba(227,30,36,0.2)]",
  secondary: "bg-street-yellow text-street-black hover:bg-street-yellow/90",
  ghost:
    "border-concrete-700 text-street-white hover:border-street-red hover:text-street-red border bg-street-black/30",
};

export default function FeaturedReleaseSection({ release }: FeaturedReleaseSectionProps) {
  return (
    <section
      aria-labelledby="featured-release-heading"
      className="bg-concrete-950 relative overflow-hidden border-t border-white/6 py-20 md:py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,198,0,0.08),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(227,30,36,0.16),_transparent_36%)]" />

      <div className="relative container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="relative mx-auto w-full max-w-md">
            <div className="border-concrete-800 from-concrete-900 to-street-black relative aspect-square overflow-hidden border bg-gradient-to-br p-5 shadow-[0_30px_80px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-1">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(227,30,36,0.26),transparent_38%,rgba(255,198,0,0.16)_100%)]" />
              <div className="absolute inset-4 border border-white/10" />
              <div className="absolute top-5 left-5">
                <span className="bg-street-yellow text-street-black inline-flex px-3 py-1 text-xs font-bold tracking-[0.3em] uppercase">
                  {release.artwork.stamp}
                </span>
              </div>
              <div className="absolute right-5 bottom-5 h-24 w-24 rounded-full border border-white/10 bg-[radial-gradient(circle,_rgba(255,255,255,0.14),_rgba(255,255,255,0.02)_48%,_transparent_52%)]" />

              <div
                role="img"
                aria-label={release.artwork.alt}
                className="relative flex h-full flex-col justify-end"
              >
                <p className="text-concrete-500 mb-2 text-xs font-semibold tracking-[0.4em] uppercase">
                  {release.format}
                </p>
                <div className="font-bebas text-street-white text-7xl leading-[0.88] uppercase md:text-8xl">
                  <div>{release.artwork.placeholderTitle}</div>
                  <div className="text-street-red">{release.artwork.placeholderSubtitle}</div>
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
              className="font-bebas text-street-white text-5xl uppercase md:text-6xl"
            >
              {release.title}
            </h2>
            <p className="text-concrete-500 mt-3 text-sm tracking-[0.28em] uppercase">
              {release.releaseNote}
            </p>
            <p className="text-concrete-300 mt-6 max-w-xl text-lg leading-relaxed">
              {release.supportingCopy}
            </p>

            <div className="border-concrete-800 mt-8 grid gap-4 border-t pt-6 sm:grid-cols-2">
              <div>
                <p className="text-concrete-500 text-xs font-semibold tracking-[0.35em] uppercase">
                  Positioning
                </p>
                <p className="text-street-white mt-2 text-lg">Music, merch, and visuals aligned</p>
              </div>
              <div>
                <p className="text-concrete-500 text-xs font-semibold tracking-[0.35em] uppercase">
                  Demo Role
                </p>
                <p className="text-street-white mt-2 text-lg">
                  Turns the homepage into an active release cycle
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {release.actions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className={`${actionClasses[action.variant]} inline-flex min-w-[184px] items-center justify-center px-6 py-3.5 text-xs font-bold tracking-[0.24em] uppercase transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5`}
                >
                  {action.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
