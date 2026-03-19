import type { ArtistLegacySectionData } from "@/data/artistLegacy";
import RevealInView from "./RevealInView";
import {
  homeEyebrowAccentClasses,
  homeEyebrowClasses,
  homeInteractiveCardClasses,
  homeSectionCopyClasses,
  homeSectionHeadingClasses,
  homeSectionMetaClasses,
  homeSectionPanelClasses,
  homeSectionShellClasses,
  homeSoftHoverClasses,
} from "./styles";

interface ArtistLegacySectionProps {
  legacy: ArtistLegacySectionData;
}

export default function ArtistLegacySection({ legacy }: ArtistLegacySectionProps) {
  return (
    <section
      id="artist-legacy"
      aria-labelledby="artist-legacy-heading"
      className={`bg-concrete-950 ${homeSectionShellClasses}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(227,30,36,0.12),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(255,198,0,0.08),_transparent_30%),linear-gradient(180deg,_rgba(18,18,18,0.96),_rgba(10,10,10,1))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(circle,_rgba(227,30,36,0.05),_transparent_68%)] blur-3xl" />

      <RevealInView className="relative container mx-auto px-4" delay={0.07}>
        <div className="grid gap-12 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:items-start xl:gap-20">
          <div className="max-w-2xl">
            <p className={homeEyebrowClasses}>
              <span className={homeEyebrowAccentClasses} />
              {legacy.sectionLabel}
            </p>
            <h2 id="artist-legacy-heading" className={homeSectionHeadingClasses}>
              {legacy.heading}
            </h2>
            <p className={`${homeSectionCopyClasses} mt-6`}>{legacy.story}</p>
            <p className={`${homeSectionMetaClasses} mt-6 max-w-xl`}>
              <span className={homeEyebrowAccentClasses} />
              {legacy.positioning}
            </p>

            <div className={`${homeSectionPanelClasses} ${homeSoftHoverClasses} mt-9`}>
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
                className={`premium-shimmer relative overflow-hidden rounded-[1.45rem] border border-white/10 bg-[linear-gradient(180deg,rgba(23,23,23,0.86),rgba(9,9,9,0.95))] p-5 shadow-[0_24px_68px_rgba(0,0,0,0.22)] backdrop-blur-md ${homeInteractiveCardClasses}`}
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
