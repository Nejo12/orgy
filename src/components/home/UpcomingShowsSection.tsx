import Link from "next/link";
import type { UpcomingShow, UpcomingShowsSectionData } from "@/data/upcomingShows";
import RevealInView from "./RevealInView";

interface UpcomingShowsSectionProps {
  content: UpcomingShowsSectionData;
}

const ctaToneClasses: Record<UpcomingShow["cta"]["tone"], string> = {
  live: "border-street-red/90 bg-street-red text-street-white hover:bg-street-red/90 shadow-[0_16px_38px_rgba(227,30,36,0.22)] border",
  soon: "bg-street-yellow text-street-black hover:bg-street-yellow/90 shadow-[0_16px_38px_rgba(255,198,0,0.16)]",
  "sold-out": "border-concrete-700 text-concrete-300 bg-street-black/30",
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
      className="bg-street-black relative scroll-mt-28 overflow-hidden border-t border-white/6 py-16 md:py-20"
    >
      <div className="from-street-red/10 absolute inset-x-0 top-0 h-px bg-gradient-to-r via-white/40 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(227,30,36,0.16),_transparent_38%),radial-gradient(circle_at_bottom_left,_rgba(250,250,250,0.06),_transparent_32%),linear-gradient(180deg,_rgba(12,12,12,0.96),_rgba(10,10,10,1))]" />

      <RevealInView className="relative container mx-auto px-4" delay={0.05}>
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-street-red mb-3 text-sm font-semibold tracking-[0.35em] uppercase">
              {content.sectionLabel}
            </p>
            <h2
              id="upcoming-shows-heading"
              className="font-bebas text-street-white text-5xl leading-[0.88] uppercase md:text-[4.8rem]"
            >
              {content.heading}
            </h2>
            <p className="text-concrete-300 mt-4 text-lg leading-relaxed">
              {content.supportingCopy}
            </p>
          </div>

          <div className="border-concrete-800 bg-concrete-950/72 max-w-sm border px-5 py-5 shadow-[0_28px_80px_rgba(0,0,0,0.28)] backdrop-blur-sm">
            <p className="text-concrete-500 text-[11px] font-semibold tracking-[0.32em] uppercase">
              Editable Schedule Layer
            </p>
            <p className="text-concrete-300 mt-3 text-sm leading-relaxed">{content.scheduleNote}</p>
          </div>
        </div>

        <div className="grid gap-4">
          {shows.map((show) => {
            const ctaClasses = ctaToneClasses[show.cta.tone];

            return (
              <article
                key={show.id}
                className="border-concrete-800 bg-concrete-900/74 relative grid gap-6 border px-6 py-6 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-sm transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:shadow-[0_28px_84px_rgba(0,0,0,0.24)] md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:px-7 md:py-7"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <div className="border-concrete-700 bg-street-black min-w-[98px] border px-4 py-3 text-center shadow-[0_16px_40px_rgba(0,0,0,0.18)]">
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
                    <p className="text-concrete-500 text-xs font-semibold tracking-[0.35em] uppercase">
                      {show.city}
                    </p>
                    <span className="text-concrete-600 text-[10px] tracking-[0.28em] uppercase">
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

                <div className="flex md:justify-end">
                  {show.cta.kind === "tickets" && show.cta.href ? (
                    <Link
                      href={show.cta.href}
                      className={`${ctaClasses} inline-flex min-w-[172px] items-center justify-center px-6 py-4 text-[11px] font-bold tracking-[0.28em] uppercase transition-[background-color,color,transform,box-shadow] duration-300 hover:-translate-y-0.5`}
                    >
                      {show.cta.label}
                    </Link>
                  ) : (
                    <span
                      className={`${ctaClasses} inline-flex min-w-[172px] items-center justify-center border px-6 py-4 text-[11px] font-bold tracking-[0.28em] uppercase`}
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
