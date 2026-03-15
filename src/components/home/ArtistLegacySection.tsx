import type { ArtistLegacySectionData } from "@/data/artistLegacy";
import RevealInView from "./RevealInView";

interface ArtistLegacySectionProps {
  legacy: ArtistLegacySectionData;
}

export default function ArtistLegacySection({ legacy }: ArtistLegacySectionProps) {
  return (
    <section
      id="artist-legacy"
      aria-labelledby="artist-legacy-heading"
      className="bg-concrete-950 relative scroll-mt-28 overflow-hidden border-t border-white/6 py-16 md:py-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(227,30,36,0.12),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(255,198,0,0.08),_transparent_30%),linear-gradient(180deg,_rgba(18,18,18,0.96),_rgba(10,10,10,1))]" />

      <RevealInView className="relative container mx-auto px-4" delay={0.07}>
        <div className="grid gap-10 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:items-start xl:gap-16">
          <div className="max-w-2xl">
            <p className="text-street-yellow mb-3 text-sm font-semibold tracking-[0.35em] uppercase">
              {legacy.sectionLabel}
            </p>
            <h2
              id="artist-legacy-heading"
              className="font-bebas text-street-white text-5xl leading-[0.88] uppercase md:text-[4.8rem]"
            >
              {legacy.heading}
            </h2>
            <p className="text-concrete-300 mt-6 text-lg leading-relaxed">{legacy.story}</p>
            <p className="text-concrete-500 mt-5 max-w-xl text-sm tracking-[0.22em] uppercase">
              {legacy.positioning}
            </p>

            <div className="border-concrete-800 bg-street-black/38 mt-8 border px-6 py-6 shadow-[0_26px_78px_rgba(0,0,0,0.22)]">
              <p className="text-concrete-500 text-xs font-semibold tracking-[0.35em] uppercase">
                {legacy.featuredMilestone.label}
              </p>
              <h3 className="font-bebas text-street-white mt-3 text-4xl uppercase md:text-5xl">
                {legacy.featuredMilestone.title}
              </h3>
              <p className="text-concrete-300 mt-4 max-w-xl text-base leading-relaxed">
                {legacy.featuredMilestone.description}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
            {legacy.highlights.map((highlight) => (
              <article
                key={highlight.label}
                className="border-concrete-800 bg-street-black/58 relative overflow-hidden border p-5 shadow-[0_24px_60px_rgba(0,0,0,0.2)] backdrop-blur-sm transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:shadow-[0_34px_84px_rgba(0,0,0,0.26)]"
              >
                <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.04),transparent_38%,rgba(227,30,36,0.08)_100%)]" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <div className="relative">
                  <p className="text-concrete-500 text-xs font-semibold tracking-[0.32em] uppercase">
                    {highlight.label}
                  </p>
                  <p className="font-bebas text-street-white mt-3 text-4xl uppercase md:text-5xl">
                    {highlight.value}
                  </p>
                  <p className="text-concrete-300 mt-3 text-sm leading-relaxed">{highlight.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealInView>
    </section>
  );
}
