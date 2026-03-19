import type { DemoStorySectionData } from "@/data/demoStory";
import RevealInView from "./RevealInView";

interface DemoStorySectionProps {
  story: DemoStorySectionData;
}

export default function DemoStorySection({ story }: DemoStorySectionProps) {
  return (
    <section
      id="demo-story"
      aria-labelledby="demo-story-heading"
      className="bg-street-black relative scroll-mt-28 overflow-hidden border-t border-white/6 py-20 md:py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,198,0,0.08),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(227,30,36,0.12),_transparent_34%),linear-gradient(180deg,_rgba(12,12,12,0.98),_rgba(8,8,8,1))]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/14 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(circle,_rgba(255,198,0,0.05),_transparent_60%)] blur-3xl" />

      <RevealInView className="relative container mx-auto px-4" delay={0.08}>
        <div className="border-concrete-800 bg-concrete-950/72 relative overflow-hidden border px-6 py-8 shadow-[0_36px_110px_rgba(0,0,0,0.3)] backdrop-blur-sm md:px-8 md:py-10">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),transparent_34%,rgba(227,30,36,0.08)_72%,rgba(255,198,0,0.05)_100%)]" />
          <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent md:inset-x-8" />

          <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-end">
            <div className="max-w-3xl">
              <p className="text-street-yellow mb-3 text-sm font-semibold tracking-[0.35em] uppercase">
                {story.sectionLabel}
              </p>
              <h2
                id="demo-story-heading"
                className="font-bebas text-street-white max-w-4xl text-4xl leading-[0.92] uppercase sm:text-5xl md:text-[4.6rem]"
              >
                {story.headline}
              </h2>
              <p className="text-concrete-300 mt-5 max-w-[46rem] text-lg leading-relaxed">
                {story.supportingCopy}
              </p>

              <ul aria-label="Platform pillars" className="mt-6 flex flex-wrap gap-2.5">
                {story.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="border-concrete-800 bg-street-black/48 text-concrete-300 inline-flex items-center border px-3 py-2 text-[11px] font-semibold tracking-[0.24em] uppercase"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-concrete-800 bg-street-black/48 max-w-xl border px-5 py-5 shadow-[0_20px_56px_rgba(0,0,0,0.18)] backdrop-blur-sm lg:justify-self-end">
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
