"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";
import type { DemoStorySectionData } from "@/data/demoStory";
import {
  homeEyebrowAccentClasses,
  homeEyebrowClasses,
  homeSectionCopyClasses,
  homeSectionHeadingClasses,
  homeSectionShellClasses,
  homeSectionPanelClasses,
  homeTagClasses,
} from "./styles";

interface DemoStorySectionProps {
  story: DemoStorySectionData;
}

const E = [0.22, 1, 0.36, 1] as const;

export default function DemoStorySection({ story }: DemoStorySectionProps) {
  const reduced = useReducedMotion();

  return (
    <section
      id="demo-story"
      aria-labelledby="demo-story-heading"
      className={`bg-street-black ${homeSectionShellClasses}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,198,0,0.08),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(227,30,36,0.12),_transparent_34%),linear-gradient(180deg,_rgba(12,12,12,0.98),_rgba(8,8,8,1))]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/14 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(circle,_rgba(255,198,0,0.05),_transparent_60%)] blur-3xl" />

      <div className="relative container mx-auto px-4">
        <motion.div
          className={`${homeSectionPanelClasses} relative overflow-hidden px-6 py-9 md:px-8 md:py-11`}
          initial={reduced ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: E }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),transparent_34%,rgba(227,30,36,0.08)_72%,rgba(255,198,0,0.05)_100%)]" />
          <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent md:inset-x-8" />

          {/* Corner brackets */}
          <div
            aria-hidden
            className="border-street-red/60 absolute top-4 left-4 h-5 w-5 border-t-2 border-l-2"
          />
          <div
            aria-hidden
            className="border-street-yellow/30 absolute right-4 bottom-4 h-5 w-5 border-r-2 border-b-2"
          />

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

              {/* Staggered tag pills */}
              <motion.ul
                aria-label="Platform pillars"
                className="mt-6 flex flex-wrap gap-2.5"
                variants={
                  reduced
                    ? undefined
                    : {
                        hidden: {},
                        show: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } },
                      }
                }
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
              >
                {story.highlights.map((highlight) => (
                  <motion.li
                    key={highlight}
                    variants={
                      reduced
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: 10, scale: 0.94 },
                            show: {
                              opacity: 1,
                              y: 0,
                              scale: 1,
                              transition: { duration: 0.4, ease: E },
                            },
                          }
                    }
                    className={homeTagClasses}
                  >
                    {highlight}
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            {/* Proof card with hover and left accent bar */}
            <motion.div
              className="premium-shimmer relative w-full max-w-xl overflow-hidden rounded-[1.45rem] border border-white/10 bg-[linear-gradient(180deg,rgba(21,21,21,0.84),rgba(8,8,8,0.94))] px-5 py-5 shadow-[0_20px_56px_rgba(0,0,0,0.18)] backdrop-blur-md lg:justify-self-end"
              whileHover={reduced ? undefined : { y: -3, transition: { duration: 0.35, ease: E } }}
              style={{ transition: "border-color 0.3s" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.18)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
              }}
            >
              {/* Left red accent bar */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: 3,
                  background: "linear-gradient(180deg, #E31E24, transparent 80%)",
                }}
              />
              <p className="text-concrete-500 text-[11px] font-semibold tracking-[0.32em] uppercase">
                Why This Demo Lands
              </p>
              <p className="text-concrete-300 mt-3 text-sm leading-relaxed md:text-base">
                {story.proofLine}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
