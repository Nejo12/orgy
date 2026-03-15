import Link from "next/link";
import type { HeroAction, HomeHeroData } from "@/data/homeHero";
import RevealInView from "./RevealInView";

interface HomeHeroSectionProps {
  hero: HomeHeroData;
}

const actionClasses: Record<HeroAction["variant"], string> = {
  primary:
    "border-street-red/90 bg-street-red text-street-white hover:bg-street-red/90 shadow-[0_18px_42px_rgba(227,30,36,0.24)] border",
  secondary:
    "border-concrete-700 text-street-white hover:border-white/20 hover:bg-white/5 border bg-street-black/30",
};

const cardAccentClasses = {
  red: "from-street-red/28 via-street-red/8 to-transparent",
  yellow: "from-street-yellow/24 via-street-yellow/8 to-transparent",
} as const;

export default function HomeHeroSection({ hero }: HomeHeroSectionProps) {
  return (
    <section
      id="home-hero"
      className="relative scroll-mt-24 overflow-hidden px-4 pt-5 pb-10 md:px-6 md:pt-8 md:pb-14 xl:pb-16"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(227,30,36,0.26),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(255,198,0,0.14),_transparent_22%),radial-gradient(circle_at_58%_58%,_rgba(255,255,255,0.04),_transparent_32%),linear-gradient(180deg,_rgba(10,10,10,0.82),_rgba(10,10,10,0.95)_42%,_rgba(10,10,10,1))]" />
      <div className="absolute inset-x-0 top-[20%] h-40 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.04),transparent)] blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />

      <RevealInView className="relative container mx-auto">
        <div className="grid min-h-[80vh] items-center gap-12 xl:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] xl:gap-16">
          <div className="max-w-[58rem] pt-10 md:pt-12">
            <span className="border-concrete-800 bg-street-black/55 text-concrete-300 inline-flex items-center gap-3 border px-4 py-2 text-[11px] font-semibold tracking-[0.34em] uppercase shadow-[0_20px_50px_rgba(0,0,0,0.25)] backdrop-blur-sm">
              <span className="bg-street-red h-2 w-2 rounded-full" />
              {hero.eyebrow}
            </span>
            <h1 className="font-bebas text-street-white mt-7 max-w-5xl text-[4.5rem] leading-[0.8] uppercase sm:text-[5.9rem] md:text-[7rem] xl:text-[9.2rem]">
              {hero.headline}
            </h1>
            <p className="text-concrete-300 mt-6 max-w-[38rem] text-[1.05rem] leading-relaxed md:text-[1.28rem] md:leading-relaxed">
              {hero.supportingCopy}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              {hero.actions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className={`${actionClasses[action.variant]} inline-flex min-w-[208px] items-center justify-center px-7 py-[1.05rem] text-[11px] font-bold tracking-[0.28em] uppercase transition-[background-color,border-color,color,transform,box-shadow] duration-300 hover:-translate-y-0.5`}
                >
                  {action.label}
                </Link>
              ))}
            </div>

            <div className="border-concrete-800 bg-concrete-950/56 mt-9 max-w-[44rem] border px-5 py-5 shadow-[0_26px_80px_rgba(0,0,0,0.24)] backdrop-blur-sm md:px-6">
              <p className="text-concrete-500 text-[11px] font-semibold tracking-[0.34em] uppercase">
                Demo Story Layer
              </p>
              <p className="text-concrete-300 mt-3 max-w-[38rem] text-sm leading-relaxed md:text-base">
                {hero.microCopy}
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[35rem] xl:max-w-[36rem]">
            <div className="border-concrete-800 bg-concrete-950/78 relative overflow-hidden border p-6 shadow-[0_46px_140px_rgba(0,0,0,0.58)] backdrop-blur-md md:p-7">
              <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.05),transparent_30%,rgba(227,30,36,0.12)_70%,rgba(255,198,0,0.08)_100%)]" />
              <div className="absolute inset-x-6 top-6 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              <div className="relative">
                <div className="mb-6 flex items-center justify-between gap-4">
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

                <div className="mb-6 grid gap-3 sm:grid-cols-3">
                  {hero.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="border-concrete-800 bg-street-black/62 border px-4 py-4 shadow-[0_18px_38px_rgba(0,0,0,0.16)] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-white/12 hover:shadow-[0_28px_56px_rgba(0,0,0,0.22)]"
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
                      className="border-concrete-800 bg-concrete-900/78 relative overflow-hidden border px-5 py-6 shadow-[0_18px_48px_rgba(0,0,0,0.18)] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:shadow-[0_34px_72px_rgba(0,0,0,0.24)]"
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${cardAccentClasses[card.accent]}`}
                        aria-hidden
                      />
                      <div className="relative">
                        <p className="text-concrete-500 text-[11px] font-semibold tracking-[0.32em] uppercase">
                          {card.title}
                        </p>
                        <p className="font-bebas text-street-white mt-3 text-[2.75rem] leading-[0.88] uppercase">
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
