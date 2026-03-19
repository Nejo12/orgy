import type { DemoStorySectionData } from "@/data/demoStory";
import RevealInView from "./RevealInView";
import {
  homeEyebrowAccentClasses,
  homeEyebrowClasses,
  homeInteractiveCardClasses,
  homeSectionPanelClasses,
  homeSectionCopyClasses,
  homeSectionHeadingClasses,
  homeSectionShellClasses,
  homeTagClasses,
} from "./styles";

interface DemoStorySectionProps {
  story: DemoStorySectionData;
}

export default function DemoStorySection({ story }: DemoStorySectionProps) {
  return (
    <section
      id="demo-story"
      aria-labelledby="demo-story-heading"
      className={`bg-street-black ${homeSectionShellClasses}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,198,0,0.08),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(227,30,36,0.12),_transparent_34%),linear-gradient(180deg,_rgba(12,12,12,0.98),_rgba(8,8,8,1))]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/14 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(circle,_rgba(255,198,0,0.05),_transparent_60%)] blur-3xl" />

      <RevealInView className="relative container mx-auto px-4" delay={0.08}>
        <div
          className={`${homeSectionPanelClasses} relative overflow-hidden px-6 py-9 md:px-8 md:py-11`}
        >
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),transparent_34%,rgba(227,30,36,0.08)_72%,rgba(255,198,0,0.05)_100%)]" />
          <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent md:inset-x-8" />

          <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-end lg:gap-10">
            <div className="max-w-3xl">
              <p className={homeEyebrowClasses}>
                <span className={homeEyebrowAccentClasses} />
                {story.sectionLabel}
              </p>
              <h2 id="demo-story-heading" className={`${homeSectionHeadingClasses} max-w-4xl`}>
                {story.headline}
              </h2>
              <p className={`${homeSectionCopyClasses} mt-5 max-w-[46rem]`}>
                {story.supportingCopy}
              </p>

              <ul aria-label="Platform pillars" className="mt-6 flex flex-wrap gap-2.5">
                {story.highlights.map((highlight) => (
                  <li key={highlight} className={homeTagClasses}>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`premium-shimmer w-full max-w-xl rounded-[1.45rem] border border-white/10 bg-[linear-gradient(180deg,rgba(21,21,21,0.84),rgba(8,8,8,0.94))] px-5 py-5 shadow-[0_20px_56px_rgba(0,0,0,0.18)] backdrop-blur-md lg:justify-self-end ${homeInteractiveCardClasses}`}
            >
              <p className="text-concrete-500 text-[11px] font-semibold tracking-[0.32em] uppercase">
                Why This Demo Lands
              </p>
              <p className="text-concrete-300 mt-3 text-sm leading-relaxed md:text-base">
                {story.proofLine}
              </p>
            </div>
          </div>
        </div>
      </RevealInView>
    </section>
  );
}
