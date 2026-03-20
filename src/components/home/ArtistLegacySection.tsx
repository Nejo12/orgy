"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";
import type { ArtistLegacySectionData } from "@/data/artistLegacy";
import {
  homeEyebrowAccentClasses,
  homeEyebrowClasses,
  homeSectionCopyClasses,
  homeSectionHeadingClasses,
  homeSectionMetaClasses,
  homeSectionPanelClasses,
  homeSectionShellClasses,
  homeSoftHoverClasses,
} from "./styles";

interface ArtistLegacySectionProps {
  legacy: ArtistLegacySectionData;
}

const E = [0.22, 1, 0.36, 1] as const;

const cardVariants = {
  hidden: { opacity: 0, x: 20, filter: "blur(6px)" },
  show: { opacity: 1, x: 0, filter: "blur(0px)" },
};

export default function ArtistLegacySection({ legacy }: ArtistLegacySectionProps) {
  const reduced = useReducedMotion();

  return (
    <section
      id="artist-legacy"
      aria-labelledby="artist-legacy-heading"
      className={`bg-concrete-950 ${homeSectionShellClasses}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(227,30,36,0.12),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(255,198,0,0.08),_transparent_30%),linear-gradient(180deg,_rgba(18,18,18,0.96),_rgba(10,10,10,1))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(circle,_rgba(227,30,36,0.05),_transparent_68%)] blur-3xl" />

      <div className="relative container mx-auto px-4">
        <div className="grid gap-12 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:items-start xl:gap-20">
          {/* ── Left column — slides from left ── */}
          <motion.div
            className="max-w-2xl"
            initial={reduced ? false : { opacity: 0, x: -28, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: E }}
          >
            <p className={homeEyebrowClasses}>
              <span className={homeEyebrowAccentClasses} />
              {legacy.sectionLabel}
            </p>
            <h2 id="artist-legacy-heading" className={homeSectionHeadingClasses}>
              {legacy.heading}
            </h2>
            <p className={`${homeSectionCopyClasses} mt-6`}>{legacy.story}</p>
            <p className={`${homeSectionMetaClasses} mt-6 max-w-xl`}>
              <span className={homeEyebrowAccentClasses} />
              {legacy.positioning}
            </p>

            {/* Featured milestone panel with red left bar */}
            <div
              className={`${homeSectionPanelClasses} ${homeSoftHoverClasses} relative mt-9 overflow-hidden`}
            >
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
              <p className="text-concrete-500 text-xs font-semibold tracking-[0.35em] uppercase">
                {legacy.featuredMilestone.label}
              </p>
              <h3 className="font-bebas text-street-white mt-3 text-4xl uppercase md:text-5xl">
                {legacy.featuredMilestone.title}
              </h3>
              <p className="text-concrete-300 mt-4 max-w-xl text-base leading-relaxed">
                {legacy.featuredMilestone.description}
              </p>
            </div>
          </motion.div>

          {/* ── Right column — staggered highlight cards ── */}
          <motion.div
            className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1"
            variants={
              reduced
                ? undefined
                : {
                    hidden: {},
                    show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
                  }
            }
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {legacy.highlights.map((highlight) => (
              <motion.article
                key={highlight.label}
                variants={reduced ? undefined : cardVariants}
                transition={{ duration: 0.6, ease: E }}
                whileHover={
                  reduced ? undefined : { y: -4, transition: { duration: 0.35, ease: E } }
                }
                className="premium-shimmer relative overflow-hidden rounded-[1.45rem] border border-white/10 bg-[linear-gradient(180deg,rgba(23,23,23,0.86),rgba(9,9,9,0.95))] p-5 shadow-[0_24px_68px_rgba(0,0,0,0.22)] backdrop-blur-md"
                style={{ transition: "border-color 0.35s, box-shadow 0.35s" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(227,30,36,0.28)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 32px_88px_rgba(0,0,0,0.32), 0 0 32px rgba(227,30,36,0.08)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 24px 68px rgba(0,0,0,0.22)";
                }}
              >
                <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.04),transparent_38%,rgba(227,30,36,0.08)_100%)]" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <div className="relative">
                  <p className="text-concrete-500 text-xs font-semibold tracking-[0.32em] uppercase">
                    {highlight.label}
                  </p>
                  <p className="font-bebas text-street-white mt-3 text-4xl uppercase md:text-5xl">
                    {highlight.value}
                  </p>
                  <p className="text-concrete-300 mt-3 text-sm leading-relaxed">{highlight.note}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
