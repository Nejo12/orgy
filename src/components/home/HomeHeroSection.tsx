import Link from "next/link";
import type { HeroAction, HomeHeroData } from "@/data/homeHero";
import RevealInView from "./RevealInView";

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
    <section
      id="home-hero"
      className="relative scroll-mt-24 overflow-hidden px-4 pt-6 pb-14 md:px-6 md:pt-10 md:pb-[4.5rem] xl:pb-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(227,30,36,0.24),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(255,198,0,0.12),_transparent_24%),linear-gradient(180deg,_rgba(10,10,10,0.84),_rgba(10,10,10,0.96)_44%,_rgba(10,10,10,1))]" />
      <div className="absolute inset-x-0 top-[20%] h-40 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.04),transparent)] blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />

      <RevealInView className="relative container mx-auto">
        <div className="grid min-h-[78vh] items-center gap-10 xl:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] xl:gap-14">
          <div className="max-w-[56rem] pt-8 md:pt-12">
            <span className="border-concrete-800 bg-street-black/55 text-concrete-300 inline-flex items-center gap-3 border px-4 py-2 text-[11px] font-semibold tracking-[0.34em] uppercase shadow-[0_20px_50px_rgba(0,0,0,0.25)] backdrop-blur-sm">
              <span className="bg-street-red h-2 w-2 rounded-full" />
              {hero.eyebrow}
            </span>
            <h1 className="font-bebas text-street-white mt-6 max-w-5xl text-[4.2rem] leading-[0.82] uppercase sm:text-[5.2rem] md:text-[6.4rem] xl:text-[8.8rem]">
              {hero.headline}
            </h1>
            <p className="text-concrete-300 mt-6 max-w-[40rem] text-lg leading-relaxed md:text-[1.35rem] md:leading-relaxed">
              {hero.supportingCopy}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {hero.actions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className={`${actionClasses[action.variant]} inline-flex min-w-[198px] items-center justify-center px-6 py-[1.125rem] text-xs font-bold tracking-[0.26em] uppercase transition-[background-color,border-color,color,transform,box-shadow] duration-300 hover:-translate-y-0.5`}
                >
                  {action.label}
                </Link>
              ))}
            </div>

            <div className="border-concrete-800 bg-concrete-950/50 mt-8 max-w-[42rem] border p-5 backdrop-blur-sm">
              <p className="text-concrete-500 text-[11px] font-semibold tracking-[0.34em] uppercase">
                Demo Story Layer
              </p>
              <p className="text-concrete-300 mt-3 text-sm leading-relaxed md:text-base">
                {hero.microCopy}
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="border-concrete-800 bg-concrete-950/75 relative overflow-hidden border p-5 shadow-[0_42px_130px_rgba(0,0,0,0.56)] backdrop-blur-sm md:p-6">
              <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.05),transparent_30%,rgba(227,30,36,0.1)_70%,rgba(255,198,0,0.06)_100%)]" />
              <div className="absolute inset-x-6 top-6 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              <div className="relative">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-concrete-500 text-[11px] font-semibold tracking-[0.34em] uppercase">
                      Campaign Snapshot
                    </p>
                    <p className="text-street-white mt-2 text-sm tracking-[0.2em] uppercase">
                      Release, live momentum, and merch aligned
                    </p>
                  </div>
                  <span className="border-concrete-700 text-concrete-300 inline-flex border px-3 py-1.5 text-[11px] font-semibold tracking-[0.24em] uppercase">
                    Demo Ready
                  </span>
                </div>

                <div className="mb-5 grid gap-3 sm:grid-cols-3">
                  {hero.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="border-concrete-800 bg-street-black/60 border p-4 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/12"
                    >
                      <p className="text-concrete-500 text-[11px] tracking-[0.3em] uppercase">
                        {item.label}
                      </p>
                      <p className="font-bebas text-street-white mt-2 text-[2.15rem] leading-none uppercase">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid gap-4">
                  {hero.featureCards.map((card) => (
                    <div
                      key={card.title}
                      className="border-concrete-800 bg-concrete-900/75 relative overflow-hidden border p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-white/15"
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${cardAccentClasses[card.accent]}`}
                        aria-hidden
                      />
                      <div className="relative">
                        <p className="text-concrete-500 text-[11px] font-semibold tracking-[0.32em] uppercase">
                          {card.title}
                        </p>
                        <p className="font-bebas text-street-white mt-3 text-[2.6rem] leading-[0.9] uppercase">
                          {card.title === "Release"
                            ? "Latest drop in motion"
                            : "Crowd energy on deck"}
                        </p>
                        <p className="text-concrete-300 mt-3 max-w-md text-sm leading-relaxed">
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
      </RevealInView>
    </section>
  );
}
