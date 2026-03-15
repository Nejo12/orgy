import Link from "next/link";
import type { HeroAction, HomeHeroData } from "@/data/homeHero";

interface HomeHeroSectionProps {
  hero: HomeHeroData;
}

const actionClasses: Record<HeroAction["variant"], string> = {
  primary:
    "bg-street-red text-street-white hover:bg-street-red/90 shadow-[0_12px_30px_rgba(227,30,36,0.2)]",
  secondary:
    "border-concrete-700 text-street-white hover:border-street-red hover:text-street-red border bg-street-black/30",
};

const cardAccentClasses = {
  red: "from-street-red/28 via-street-red/8 to-transparent",
  yellow: "from-street-yellow/24 via-street-yellow/8 to-transparent",
} as const;

export default function HomeHeroSection({ hero }: HomeHeroSectionProps) {
  return (
    <section className="relative overflow-hidden px-4 pt-8 pb-20 md:px-6 md:pt-14 md:pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(227,30,36,0.22),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(255,198,0,0.12),_transparent_28%),linear-gradient(180deg,_rgba(10,10,10,0.92),_rgba(10,10,10,1))]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />

      <div className="relative container mx-auto">
        <div className="grid min-h-[84vh] items-center gap-12 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
          <div className="max-w-[54rem]">
            <p className="text-concrete-400 mb-5 text-sm font-semibold tracking-[0.45em] uppercase">
              {hero.eyebrow}
            </p>
            <h1 className="font-bebas text-street-white max-w-5xl text-6xl leading-[0.86] uppercase sm:text-7xl md:text-[5.4rem] xl:text-[8.4rem]">
              {hero.headline}
            </h1>
            <p className="text-concrete-300 mt-7 max-w-2xl text-lg leading-relaxed md:text-xl">
              {hero.supportingCopy}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {hero.actions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className={`${actionClasses[action.variant]} inline-flex min-w-[188px] items-center justify-center px-6 py-4 text-xs font-bold tracking-[0.24em] uppercase transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5`}
                >
                  {action.label}
                </Link>
              ))}
            </div>

            <p className="text-concrete-500 mt-7 max-w-2xl text-sm tracking-[0.22em] uppercase">
              {hero.microCopy}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="border-concrete-800 bg-concrete-950/70 relative overflow-hidden border p-5 shadow-[0_40px_120px_rgba(0,0,0,0.55)] backdrop-blur-sm md:p-6">
              <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.05),transparent_40%,rgba(227,30,36,0.09)_100%)]" />

              <div className="relative">
                <div className="mb-5 grid gap-3 sm:grid-cols-3">
                  {hero.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="border-concrete-800 bg-street-black/60 border p-4 transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <p className="text-concrete-500 text-[11px] tracking-[0.3em] uppercase">
                        {item.label}
                      </p>
                      <p className="font-bebas text-street-white mt-2 text-3xl uppercase">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid gap-4">
                  {hero.featureCards.map((card) => (
                    <div
                      key={card.title}
                      className="border-concrete-800 bg-concrete-900/70 relative overflow-hidden border p-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/15"
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${cardAccentClasses[card.accent]}`}
                        aria-hidden
                      />
                      <div className="relative">
                        <p className="text-concrete-500 text-xs tracking-[0.3em] uppercase">
                          {card.title}
                        </p>
                        <p className="font-bebas text-street-white mt-3 text-4xl uppercase">
                          {card.title === "Release"
                            ? "Latest drop in motion"
                            : "Crowd energy on deck"}
                        </p>
                        <p className="text-concrete-300 mt-3 text-sm leading-relaxed">
                          {card.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
