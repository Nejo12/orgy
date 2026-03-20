"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";
import type { FeaturedRelease, ReleaseAction } from "@/data/featuredRelease";
import {
  homeCtaBaseClasses,
  homeCtaClasses,
  homeEyebrowAccentClasses,
  homeEyebrowClasses,
  homeSectionCopyClasses,
  homeSectionHeadingClasses,
  homeSectionShellClasses,
} from "./styles";

interface FeaturedReleaseSectionProps {
  release: FeaturedRelease;
}

const E = [0.22, 1, 0.36, 1] as const;

const actionClasses: Record<ReleaseAction["variant"], string> = {
  primary: homeCtaClasses.primary,
  secondary: homeCtaClasses.accent,
  ghost: homeCtaClasses.secondary,
};

export default function FeaturedReleaseSection({ release }: FeaturedReleaseSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section
      id="featured-release"
      aria-labelledby="featured-release-heading"
      className={`bg-concrete-950 ${homeSectionShellClasses}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,198,0,0.08),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(227,30,36,0.16),_transparent_36%),linear-gradient(180deg,_rgba(24,24,24,0.96),_rgba(14,14,14,1))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(circle,_rgba(255,198,0,0.05),_transparent_68%)] blur-3xl" />

      <div className="relative container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          {/* ── Image column — slides in from left ── */}
          <motion.div
            className="relative mx-auto w-full max-w-[31rem] md:max-w-[33rem]"
            initial={reduced ? false : { opacity: 0, x: -32, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: E }}
          >
            <motion.div
              className="border-concrete-800 from-concrete-900 to-street-black premium-shimmer relative aspect-square overflow-hidden rounded-[1.75rem] border bg-gradient-to-br p-5 shadow-[0_42px_120px_rgba(0,0,0,0.62)]"
              whileHover={
                reduced ? undefined : { scale: 1.015, transition: { duration: 0.6, ease: E } }
              }
            >
              <Image
                src={release.artwork.src ?? "/artist-assets/releases/featured-release-eros.jpg"}
                alt={release.artwork.alt}
                fill
                priority
                sizes="(min-width: 1024px) 38rem, 92vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_24%),radial-gradient(circle_at_bottom,_rgba(227,30,36,0.12),_transparent_32%),linear-gradient(180deg,rgba(8,8,8,0.08),rgba(8,8,8,0.22)_36%,rgba(8,8,8,0.84)_100%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(227,30,36,0.22),transparent_38%,rgba(255,198,0,0.14)_100%)]" />
              <div className="absolute inset-4 border border-white/10" />
              <div className="absolute inset-x-5 top-5 h-px bg-gradient-to-r from-transparent via-white/16 to-transparent" />

              {/* Corner brackets */}
              <div
                aria-hidden
                className="border-street-red absolute top-4 left-4 h-5 w-5 border-t-2 border-l-2"
              />
              <div
                aria-hidden
                className="border-street-yellow/50 absolute right-4 bottom-4 h-5 w-5 border-r-2 border-b-2"
              />

              <div className="absolute top-5 left-5">
                <motion.span
                  className="bg-street-yellow text-street-black inline-flex px-3 py-1 text-xs font-bold tracking-[0.3em] uppercase"
                  animate={reduced ? {} : { rotate: [-0.8, 0.8, -0.8] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  {release.artwork.stamp}
                </motion.span>
              </div>
              <div className="absolute right-5 bottom-5 h-24 w-24 rounded-full border border-white/10 bg-[radial-gradient(circle,_rgba(255,255,255,0.14),_rgba(255,255,255,0.02)_48%,_transparent_52%)]" />

              <div className="relative flex h-full flex-col justify-end">
                <div className="border-concrete-800 bg-street-black/64 max-w-[18rem] border p-4 shadow-[0_18px_48px_rgba(0,0,0,0.24)] backdrop-blur-sm">
                  <p className="text-concrete-400 mb-2 text-xs font-semibold tracking-[0.4em] uppercase">
                    {release.format}
                  </p>
                  <p className="font-bebas text-street-white text-4xl leading-[0.9] uppercase md:text-5xl">
                    {release.title}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Info column — slides in from right ── */}
          <motion.div
            className="max-w-2xl"
            initial={reduced ? false : { opacity: 0, x: 32, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: E, delay: 0.1 }}
          >
            <p className={homeEyebrowClasses}>
              <span className={homeEyebrowAccentClasses} />
              {release.sectionLabel}
            </p>
            <h2 id="featured-release-heading" className={homeSectionHeadingClasses}>
              {release.title}
            </h2>

            {/* Pulsing release note */}
            <motion.p
              className="text-concrete-500 mt-4 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] uppercase"
              animate={reduced ? {} : { opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className={homeEyebrowAccentClasses} />
              {release.releaseNote}
            </motion.p>

            <p className={`${homeSectionCopyClasses} mt-5`}>{release.supportingCopy}</p>

            {/* Info panels */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  label: "Positioning",
                  body: "Music, merch, and visuals aligned",
                  accent: "#E31E24",
                },
                {
                  label: "Demo Role",
                  body: "Turns the homepage into an active release cycle",
                  accent: "#FFC600",
                },
              ].map((panel, i) => (
                <motion.div
                  key={panel.label}
                  className="premium-shimmer relative overflow-hidden border border-white/10 bg-[linear-gradient(180deg,rgba(28,28,28,0.86),rgba(9,9,9,0.97))] px-5 py-5 shadow-[0_34px_104px_rgba(0,0,0,0.3)] backdrop-blur-md"
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, ease: E, delay: 0.22 + i * 0.1 }}
                  whileHover={reduced ? undefined : { y: -3, transition: { duration: 0.35 } }}
                  style={{ transition: "border-color 0.3s" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.18)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                  }}
                >
                  {/* Left accent bar */}
                  <div
                    aria-hidden
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: 3,
                      background: `linear-gradient(180deg, ${panel.accent}, transparent 80%)`,
                    }}
                  />
                  <p className="text-concrete-500 text-xs font-semibold tracking-[0.35em] uppercase">
                    {panel.label}
                  </p>
                  <p className="text-street-white mt-2 text-lg leading-snug">{panel.body}</p>
                </motion.div>
              ))}
            </div>

            {/* Action buttons — staggered */}
            <motion.div
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: E, delay: 0.38 }}
            >
              {release.actions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className={`${homeCtaBaseClasses} ${actionClasses[action.variant]} w-full sm:w-auto`}
                >
                  {action.label}
                </Link>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
