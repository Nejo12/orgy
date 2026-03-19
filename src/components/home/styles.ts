export const homePageContentClasses = "relative mx-auto max-w-[96rem]";

export const homeSectionShellClasses =
  "relative scroll-mt-28 overflow-hidden border-t border-white/[0.07] py-[5.5rem] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-[-2.5rem] after:h-24 after:bg-[radial-gradient(circle,_rgba(255,255,255,0.04),_transparent_68%)] after:opacity-70 after:blur-3xl md:py-[7.25rem] xl:py-[8.75rem]";

export const homeSectionIntroClasses =
  "mb-14 flex flex-col gap-8 md:mb-[4.75rem] md:flex-row md:items-end md:justify-between lg:gap-12";

export const homeEyebrowClasses =
  "inline-flex items-center gap-3 border border-white/10 bg-white/[0.03] px-4 py-2 text-[11px] font-semibold tracking-[0.34em] uppercase text-concrete-300 shadow-[0_12px_34px_rgba(0,0,0,0.16)] backdrop-blur-sm";

export const homeEyebrowAccentClasses =
  "h-2 w-2 rounded-full bg-street-red shadow-[0_0_18px_rgba(227,30,36,0.72)]";

export const homeSectionHeadingClasses =
  "text-balance font-bebas text-street-white text-[clamp(3.35rem,7vw,6.15rem)] leading-[0.82] uppercase tracking-[0.015em]";

export const homeHeroHeadingClasses =
  "text-balance font-bebas text-street-white text-[clamp(4.25rem,11vw,9.8rem)] leading-[0.78] uppercase tracking-[0.01em]";

export const homeSectionCopyClasses =
  "mt-5 max-w-[46rem] text-pretty text-[1rem] leading-[1.82] text-concrete-300 md:text-[1.12rem]";

export const homeHeroCopyClasses =
  "mt-7 max-w-[40rem] text-pretty text-[1.02rem] leading-[1.82] text-concrete-300 md:text-[1.22rem]";

export const homeSectionMetaClasses =
  "mt-4 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] uppercase text-concrete-500";

export const homePanelClasses =
  "rounded-[1.55rem] border border-white/10 bg-[linear-gradient(180deg,rgba(28,28,28,0.86),rgba(9,9,9,0.97))] px-6 py-6 shadow-[0_34px_104px_rgba(0,0,0,0.3)] backdrop-blur-md transition-[transform,border-color,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

export const homeInsetPanelClasses =
  "rounded-[1.75rem] border border-white/9 bg-[linear-gradient(180deg,rgba(20,20,20,0.88),rgba(8,8,8,0.95))] shadow-[0_28px_84px_rgba(0,0,0,0.26)] backdrop-blur-sm";

export const homeSectionPanelClasses = `${homePanelClasses} premium-shimmer`;

export const homeCtaBaseClasses =
  "inline-flex min-w-[188px] items-center justify-center rounded-full border px-6 py-[1rem] text-center text-[11px] font-bold tracking-[0.3em] uppercase transition-[background-color,border-color,color,transform,box-shadow,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:saturate-[1.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0";

export const homeCtaClasses = {
  primary:
    "border-street-red/90 bg-[linear-gradient(180deg,rgba(239,43,49,1),rgba(196,21,28,0.98))] text-street-white shadow-[0_20px_52px_rgba(227,30,36,0.28)] hover:border-street-red hover:bg-[linear-gradient(180deg,rgba(247,58,64,1),rgba(210,27,35,1))] hover:shadow-[0_28px_64px_rgba(227,30,36,0.34)] focus-visible:ring-street-red/60",
  accent:
    "border-white/10 bg-[linear-gradient(180deg,rgba(255,209,71,1),rgba(236,174,8,1))] text-street-black shadow-[0_18px_44px_rgba(255,198,0,0.22)] hover:bg-[linear-gradient(180deg,rgba(255,220,102,1),rgba(244,187,20,1))] hover:shadow-[0_24px_54px_rgba(255,198,0,0.28)] focus-visible:ring-street-yellow/50",
  secondary:
    "border-white/12 bg-white/[0.035] text-street-white hover:border-white/20 hover:bg-white/[0.07] hover:shadow-[0_22px_48px_rgba(255,255,255,0.08)] focus-visible:ring-white/30",
  muted:
    "border-white/10 bg-white/[0.025] text-concrete-300 shadow-[0_12px_30px_rgba(0,0,0,0.18)] focus-visible:ring-white/20",
} as const;

export const homeInteractiveCardClasses =
  "transition-[transform,border-color,box-shadow,background-color,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-white/18 hover:bg-white/[0.05] hover:shadow-[0_46px_118px_rgba(0,0,0,0.34)] hover:saturate-[1.03]";

export const homeMediaFrameClasses =
  "transition-[transform,filter,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_52px_124px_rgba(0,0,0,0.44)]";

export const homeSoftHoverClasses =
  "transition-[transform,border-color,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-white/14 hover:shadow-[0_34px_80px_rgba(0,0,0,0.28)]";

export const homeTagClasses =
  "inline-flex items-center border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] font-semibold tracking-[0.26em] uppercase text-concrete-300 shadow-[0_10px_28px_rgba(0,0,0,0.14)] backdrop-blur-sm";

export const homeMetricTileClasses =
  "rounded-[1.35rem] border border-white/10 bg-[linear-gradient(180deg,rgba(24,24,24,0.84),rgba(8,8,8,0.95))] shadow-[0_22px_60px_rgba(0,0,0,0.22)] backdrop-blur-sm";
