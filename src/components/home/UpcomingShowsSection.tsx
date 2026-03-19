import Link from "next/link";
import type { UpcomingShow, UpcomingShowsSectionData } from "@/data/upcomingShows";
import RevealInView from "./RevealInView";
import {
  homeCtaBaseClasses,
  homeCtaClasses,
  homeEyebrowAccentClasses,
  homeEyebrowClasses,
  homeInteractiveCardClasses,
  homeSectionMetaClasses,
  homeSectionIntroClasses,
  homeSectionPanelClasses,
  homeSectionCopyClasses,
  homeSectionHeadingClasses,
  homeSectionShellClasses,
  homeSoftHoverClasses,
} from "./styles";

interface UpcomingShowsSectionProps {
  content: UpcomingShowsSectionData;
}

const ctaToneClasses: Record<UpcomingShow["cta"]["tone"], string> = {
  live: homeCtaClasses.primary,
  soon: homeCtaClasses.accent,
  "sold-out": homeCtaClasses.muted,
};

export default function UpcomingShowsSection({ content }: UpcomingShowsSectionProps) {
  const shows = content.shows;

  if (!shows.length) {
    return null;
  }

  return (
    <section
      id="upcoming-shows"
      aria-labelledby="upcoming-shows-heading"
      className={`bg-street-black ${homeSectionShellClasses}`}
    >
      <div className="from-street-red/10 absolute inset-x-0 top-0 h-px bg-gradient-to-r via-white/40 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(227,30,36,0.16),_transparent_38%),radial-gradient(circle_at_bottom_left,_rgba(250,250,250,0.06),_transparent_32%),linear-gradient(180deg,_rgba(12,12,12,0.96),_rgba(10,10,10,1))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(circle,_rgba(227,30,36,0.06),_transparent_68%)] blur-3xl" />

      <RevealInView className="relative container mx-auto px-4" delay={0.05}>
        <div className={homeSectionIntroClasses}>
          <div className="max-w-2xl">
            <p className={homeEyebrowClasses}>
              <span className={homeEyebrowAccentClasses} />
              {content.sectionLabel}
            </p>
            <h2 id="upcoming-shows-heading" className={homeSectionHeadingClasses}>
              {content.heading}
            </h2>
            <p className={homeSectionCopyClasses}>{content.supportingCopy}</p>
          </div>

          <div className={`${homeSectionPanelClasses} ${homeSoftHoverClasses} max-w-sm`}>
            <p className="text-concrete-500 text-[11px] font-semibold tracking-[0.32em] uppercase">
              Editable Schedule Layer
            </p>
            <p className="text-concrete-300 mt-3 text-sm leading-relaxed">{content.scheduleNote}</p>
          </div>
        </div>

        <div className="grid gap-4 md:gap-5">
          {shows.map((show) => {
            const ctaClasses = ctaToneClasses[show.cta.tone];

            return (
              <article
                key={show.id}
                className={`premium-shimmer relative grid gap-6 border border-white/10 bg-[linear-gradient(180deg,rgba(23,23,23,0.82),rgba(10,10,10,0.95))] px-5 py-5 shadow-[0_24px_72px_rgba(0,0,0,0.22)] backdrop-blur-md md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:px-7 md:py-7 ${homeInteractiveCardClasses}`}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <div className="min-w-[102px] border border-white/10 bg-white/[0.035] px-4 py-3 text-center shadow-[0_16px_40px_rgba(0,0,0,0.18)] backdrop-blur-sm">
                  <time dateTime={show.date.iso} className="block">
                    <span className="text-street-red block text-xs font-semibold tracking-[0.35em] uppercase">
                      {show.date.month}
                    </span>
                    <span className="font-bebas text-street-white block text-5xl leading-none">
                      {show.date.day}
                    </span>
                    <span className="text-concrete-400 mt-1 block text-xs tracking-[0.2em] uppercase">
                      {show.date.weekday}
                    </span>
                  </time>
                </div>

                <div className="min-w-0">
                  <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <p className={homeSectionMetaClasses}>
                      <span className={homeEyebrowAccentClasses} />
                      {show.city}
                    </p>
                    <span className="text-concrete-400 border border-white/8 bg-white/[0.025] px-2 py-1 text-[10px] tracking-[0.28em] uppercase">
                      Live Event
                    </span>
                  </div>
                  <h3 className="font-bebas text-street-white text-3xl uppercase md:text-4xl">
                    {show.venue}
                  </h3>
                  {show.support && (
                    <p className="text-concrete-300 mt-2 max-w-2xl text-sm md:text-base">
                      {show.support}
                    </p>
                  )}
                </div>

                <div className="flex w-full md:w-auto md:justify-end">
                  {show.cta.kind === "tickets" && show.cta.href ? (
                    <Link
                      href={show.cta.href}
                      className={`${homeCtaBaseClasses} ${ctaClasses} w-full sm:w-auto md:min-w-[184px]`}
                    >
                      {show.cta.label}
                    </Link>
                  ) : (
                    <span
                      className={`${homeCtaBaseClasses} ${ctaClasses} w-full sm:w-auto md:min-w-[184px]`}
                    >
                      {show.cta.label}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </RevealInView>
    </section>
  );
}
