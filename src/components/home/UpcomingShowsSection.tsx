import Link from "next/link";
import type { UpcomingShow } from "@/data/upcomingShows";

interface UpcomingShowsSectionProps {
  shows: UpcomingShow[];
}

const ctaToneClasses: Record<UpcomingShow["cta"]["tone"], string> = {
  live: "bg-street-red text-street-white hover:bg-street-red/90",
  soon: "bg-street-yellow text-street-black hover:bg-street-yellow/90",
  "sold-out": "border-concrete-700 text-concrete-300",
};

export default function UpcomingShowsSection({ shows }: UpcomingShowsSectionProps) {
  if (!shows.length) {
    return null;
  }

  return (
    <section
      aria-labelledby="upcoming-shows-heading"
      className="bg-street-black relative overflow-hidden py-20"
    >
      <div className="from-street-red/10 absolute inset-x-0 top-0 h-px bg-gradient-to-r via-white/40 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(227,30,36,0.16),_transparent_38%),radial-gradient(circle_at_bottom_left,_rgba(250,250,250,0.06),_transparent_32%)]" />

      <div className="relative container mx-auto px-4">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-street-red mb-3 text-sm font-semibold tracking-[0.35em] uppercase">
              Live Dates
            </p>
            <h2
              id="upcoming-shows-heading"
              className="font-bebas text-street-white text-5xl uppercase md:text-6xl"
            >
              Upcoming Shows
            </h2>
            <p className="text-concrete-300 mt-4 text-lg leading-relaxed">
              Neue Termine, neue Stadte, derselbe Druck. Die nachsten Shows halten die Plattform
              lebendig und geben dem Demo sofort Bewegung.
            </p>
          </div>

          <p className="text-concrete-500 max-w-sm text-sm tracking-[0.25em] uppercase">
            Demo schedule for homepage presentation
          </p>
        </div>

        <div className="grid gap-5">
          {shows.map((show) => {
            const ctaClasses = ctaToneClasses[show.cta.tone];

            return (
              <article
                key={show.id}
                className="border-concrete-800 bg-concrete-900/70 grid gap-6 border p-6 backdrop-blur-sm transition-colors md:grid-cols-[auto_1fr_auto] md:items-center"
              >
                <div className="border-concrete-700 bg-street-black min-w-[92px] border px-4 py-3 text-center">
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
                  <p className="text-concrete-500 mb-2 text-xs font-semibold tracking-[0.35em] uppercase">
                    {show.city}
                  </p>
                  <h3 className="font-bebas text-street-white text-3xl uppercase md:text-4xl">
                    {show.venue}
                  </h3>
                  {show.support && (
                    <p className="text-concrete-300 mt-2 text-sm md:text-base">{show.support}</p>
                  )}
                </div>

                <div className="flex md:justify-end">
                  {show.cta.kind === "tickets" && show.cta.href ? (
                    <Link
                      href={show.cta.href}
                      className={`${ctaClasses} inline-flex min-w-[148px] items-center justify-center px-5 py-3 text-sm font-bold uppercase transition-colors`}
                    >
                      {show.cta.label}
                    </Link>
                  ) : (
                    <span
                      className={`${ctaClasses} inline-flex min-w-[148px] items-center justify-center border px-5 py-3 text-sm font-bold uppercase`}
                    >
                      {show.cta.label}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
