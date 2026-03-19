import Link from "next/link";
import type { HeroAction, HomeHeroData } from "@/data/homeHero";
import RevealInView from "./RevealInView";
import {
  homeCtaBaseClasses,
  homeCtaClasses,
  homeEyebrowAccentClasses,
  homeEyebrowClasses,
  homeInteractiveCardClasses,
  homePanelClasses,
  homeHeroCopyClasses,
  homeHeroHeadingClasses,
  homeInsetPanelClasses,
  homeMetricTileClasses,
  homeSoftHoverClasses,
} from "./styles";

interface HomeHeroSectionProps {
  hero: HomeHeroData;
}

const actionClasses: Record<HeroAction["variant"], string> = {
  primary: homeCtaClasses.primary,
  secondary: homeCtaClasses.secondary,
};

const cardAccentClasses = {
  red: "from-street-red/28 via-street-red/8 to-transparent",
  yellow: "from-street-yellow/24 via-street-yellow/8 to-transparent",
} as const;

export default function HomeHeroSection({ hero }: HomeHeroSectionProps) {
  return (
    <section
      id="home-hero"
      className="relative scroll-mt-24 overflow-hidden px-4 pt-4 pb-14 md:px-6 md:pt-8 md:pb-20 xl:pb-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_8%_16%,_rgba(227,30,36,0.28),_transparent_22%),radial-gradient(circle_at_88%_12%,_rgba(255,198,0,0.16),_transparent_20%),radial-gradient(circle_at_42%_34%,_rgba(255,255,255,0.06),_transparent_24%),linear-gradient(180deg,_rgba(10,10,10,0.62),_rgba(10,10,10,0.92)_46%,_rgba(8,8,8,1))]" />
      <div className="absolute inset-x-0 top-[18%] h-48 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.045),transparent)] blur-3xl" />
      <div className="absolute top-[20%] left-[4%] h-52 w-52 rounded-full bg-[radial-gradient(circle,_rgba(227,30,36,0.18),_transparent_62%)] blur-3xl" />
      <div className="absolute top-[12%] right-[8%] h-44 w-44 rounded-full bg-[radial-gradient(circle,_rgba(255,198,0,0.12),_transparent_62%)] blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/26 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(circle,_rgba(227,30,36,0.08),_transparent_68%)] blur-3xl" />

      <RevealInView className="relative container mx-auto">
        <div className="grid min-h-[78vh] items-center gap-12 md:min-h-[84vh] xl:min-h-[88vh] xl:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] xl:gap-20">
          <div className="max-w-[60rem] pt-10 md:pt-14">
            <span className={homeEyebrowClasses}>
              <span className={homeEyebrowAccentClasses} />
              {hero.eyebrow}
            </span>
            <h1 className={`${homeHeroHeadingClasses} mt-7 max-w-[6.6em] md:mt-8`}>
              {hero.headline}
            </h1>
            <p className={homeHeroCopyClasses}>{hero.supportingCopy}</p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              {hero.actions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className={`${homeCtaBaseClasses} ${actionClasses[action.variant]} w-full px-7 py-[1.05rem] sm:w-auto sm:min-w-[208px]`}
                >
                  {action.label}
                </Link>
              ))}
            </div>

            <div
              className={`${homePanelClasses} ${homeSoftHoverClasses} premium-shimmer mt-9 max-w-[46rem] md:mt-10 md:px-7 md:py-7`}
            >
              <p className="text-concrete-500 text-[11px] font-semibold tracking-[0.34em] uppercase">
                Demo Story Layer
              </p>
              <p className="text-concrete-300 mt-4 max-w-[40rem] text-sm leading-relaxed md:text-base">
                {hero.microCopy}
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[35rem] xl:max-w-[37rem]">
            <div
              className={`${homeInsetPanelClasses} ${homeSoftHoverClasses} premium-shimmer relative overflow-hidden p-6 shadow-[0_54px_150px_rgba(0,0,0,0.62)] md:p-7`}
            >
              <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.06),transparent_30%,rgba(227,30,36,0.13)_70%,rgba(255,198,0,0.08)_100%)]" />
              <div className="absolute inset-x-6 top-6 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <div className="absolute right-0 bottom-0 h-36 w-36 bg-[radial-gradient(circle,_rgba(227,30,36,0.14),_transparent_62%)] blur-2xl" />

              <div className="relative">
                <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-concrete-500 text-[11px] font-semibold tracking-[0.34em] uppercase">
                      Campaign Snapshot
                    </p>
                    <p className="text-street-white mt-2 text-sm tracking-[0.2em] uppercase">
                      Release, live momentum, and merch aligned
                    </p>
                  </div>
                  <span className="text-concrete-300 border border-white/12 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold tracking-[0.24em] uppercase shadow-[0_10px_24px_rgba(0,0,0,0.14)]">
                    Demo Ready
                  </span>
                </div>

                <div className="mb-7 grid gap-3 sm:grid-cols-3">
                  {hero.highlights.map((item) => (
                    <div
                      key={item.label}
                      className={`${homeMetricTileClasses} px-4 py-4 ${homeSoftHoverClasses}`}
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
                      className={`premium-shimmer relative overflow-hidden border border-white/10 bg-[linear-gradient(180deg,rgba(24,24,24,0.86),rgba(11,11,11,0.95))] px-5 py-6 shadow-[0_18px_48px_rgba(0,0,0,0.18)] ${homeInteractiveCardClasses}`}
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${cardAccentClasses[card.accent]}`}
                        aria-hidden
                      />
                      <div className="relative">
                        <p className="text-concrete-500 text-[11px] font-semibold tracking-[0.32em] uppercase">
                          {card.title}
                        </p>
                        <p className="font-bebas text-street-white mt-3 text-[2.45rem] leading-[0.88] uppercase md:text-[2.75rem]">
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
