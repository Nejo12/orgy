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
      className="bg-street-black relative scroll-mt-28 overflow-hidden border-t border-white/6 py-[4.5rem] md:py-[5.5rem]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,198,0,0.08),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(227,30,36,0.12),_transparent_34%),linear-gradient(180deg,_rgba(12,12,12,0.98),_rgba(8,8,8,1))]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/14 to-transparent" />

      <RevealInView className="relative container mx-auto px-4" delay={0.08}>
        <div className="border-concrete-800 bg-concrete-950/68 relative overflow-hidden border px-6 py-8 shadow-[0_32px_100px_rgba(0,0,0,0.28)] backdrop-blur-sm md:px-8 md:py-10">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),transparent_34%,rgba(227,30,36,0.08)_72%,rgba(255,198,0,0.05)_100%)]" />
          <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent md:inset-x-8" />

          <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-end">
            <div className="max-w-3xl">
              <p className="text-street-yellow mb-3 text-sm font-semibold tracking-[0.35em] uppercase">
                {story.sectionLabel}
              </p>
              <h2
                id="demo-story-heading"
                className="font-bebas text-street-white max-w-4xl text-4xl leading-[0.92] uppercase sm:text-5xl md:text-6xl"
              >
                {story.headline}
              </h2>
              <p className="text-concrete-300 mt-5 max-w-[46rem] text-lg leading-relaxed">
                {story.supportingCopy}
              </p>
            </div>

            <div className="border-concrete-800 bg-street-black/44 max-w-xl border p-5 backdrop-blur-sm lg:justify-self-end">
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
