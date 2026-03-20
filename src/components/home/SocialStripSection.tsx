"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";
import type { SocialAction, SocialFeedSectionData, SocialPost } from "@/data/socialFeed";
import {
  homeCtaBaseClasses,
  homeCtaClasses,
  homeEyebrowAccentClasses,
  homeEyebrowClasses,
  homeInteractiveCardClasses,
  homeMediaFrameClasses,
  homeMetricTileClasses,
  homeSectionCopyClasses,
  homeSectionHeadingClasses,
  homeSectionShellClasses,
  homeSectionPanelClasses,
  homeSoftHoverClasses,
} from "./styles";

interface SocialStripSectionProps {
  feed: SocialFeedSectionData;
}

const E = [0.22, 1, 0.36, 1] as const;

const actionClasses: Record<SocialAction["variant"], string> = {
  primary: homeCtaClasses.primary,
  secondary: homeCtaClasses.accent,
  ghost: homeCtaClasses.secondary,
};

const accentClasses: Record<SocialPost["accent"], string> = {
  red: "from-street-red/25 via-street-red/10 to-transparent",
  yellow: "from-street-yellow/20 via-street-yellow/8 to-transparent",
  white: "from-white/18 via-white/8 to-transparent",
};

const accentTopBorder: Record<SocialPost["accent"], string> = {
  red: "rgba(227,30,36,0.5)",
  yellow: "rgba(255,198,0,0.45)",
  white: "rgba(255,255,255,0.25)",
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
};

export default function SocialStripSection({ feed }: SocialStripSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section
      id="social-strip"
      aria-labelledby="social-strip-heading"
      className={`bg-street-black ${homeSectionShellClasses}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.05),_transparent_25%),linear-gradient(180deg,_rgba(20,20,20,0.94),_rgba(10,10,10,1))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(circle,_rgba(255,255,255,0.05),_transparent_68%)] blur-3xl" />

      <div className="relative container mx-auto px-4">
        {/* Section header */}
        <motion.div
          className="mb-14 flex flex-col gap-8 md:mb-[4.75rem] md:flex-row md:items-end md:justify-between lg:gap-12"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: E }}
        >
          <div className="max-w-2xl">
            <p className={homeEyebrowClasses}>
              <span className={homeEyebrowAccentClasses} />
              {feed.sectionLabel}
            </p>
            <h2 id="social-strip-heading" className={homeSectionHeadingClasses}>
              {feed.heading}
            </h2>
            <p className={homeSectionCopyClasses}>{feed.supportingCopy}</p>
          </div>

          <div
            className={`${homeSectionPanelClasses} ${homeSoftHoverClasses} flex flex-col gap-4 md:max-w-md md:items-end`}
          >
            <p className="text-concrete-500 self-start text-[11px] font-semibold tracking-[0.32em] uppercase">
              Platform Links
            </p>
            {feed.actions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className={`${homeCtaBaseClasses} ${actionClasses[action.variant]} w-full sm:w-auto`}
              >
                {action.label}
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Cards grid — staggered */}
        <motion.div
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"
          variants={
            reduced
              ? undefined
              : {
                  hidden: {},
                  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
                }
          }
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.08 }}
        >
          {feed.posts.map((post) => (
            <motion.article
              key={post.id}
              variants={reduced ? undefined : cardVariants}
              transition={{ duration: 0.65, ease: E }}
              whileHover={reduced ? undefined : { y: -5, transition: { duration: 0.35, ease: E } }}
              className={`premium-shimmer group relative overflow-hidden border border-white/10 bg-[linear-gradient(180deg,rgba(24,24,24,0.84),rgba(10,10,10,0.95))] p-5 shadow-[0_28px_78px_rgba(0,0,0,0.26)] backdrop-blur-md ${homeInteractiveCardClasses}`}
              style={{ transition: "border-color 0.35s, box-shadow 0.35s" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.16)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
              }}
            >
              {/* Accent top border */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: `linear-gradient(90deg, ${accentTopBorder[post.accent]}, transparent 60%)`,
                }}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-br ${accentClasses[post.accent]}`}
                aria-hidden
              />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

              <div className="relative">
                {/* Card header */}
                <div className="mb-7 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-concrete-500 mt-4 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] uppercase">
                      <span className={homeEyebrowAccentClasses} />
                      {post.platform}
                    </p>
                    <p className="text-street-white mt-2 text-sm font-semibold tracking-[0.22em] uppercase">
                      {post.format}
                    </p>
                  </div>
                  {/* Pulsing live badge */}
                  <span className="text-concrete-200 inline-flex items-center gap-1.5 border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold tracking-[0.2em] uppercase shadow-[0_10px_24px_rgba(0,0,0,0.14)]">
                    <motion.span
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        background: "#E31E24",
                        flexShrink: 0,
                        display: "block",
                      }}
                      animate={reduced ? {} : { opacity: [1, 0.4, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    Live
                  </span>
                </div>

                {/* Post image */}
                <div
                  className={`border-concrete-800 relative mb-6 aspect-[4/5] overflow-hidden rounded-[1.45rem] border shadow-[0_18px_44px_rgba(0,0,0,0.16)] ${homeMediaFrameClasses}`}
                >
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    fill
                    sizes="(min-width: 1280px) 18rem, (min-width: 768px) 44vw, 100vw"
                    className="object-cover object-center transition-[transform,filter] duration-500 group-hover:scale-[1.04] group-hover:brightness-105"
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_24%),linear-gradient(180deg,rgba(8,8,8,0.04),rgba(8,8,8,0.16)_32%,rgba(8,8,8,0.82)_100%)]" />
                  <div className="absolute inset-3 border border-white/10" />
                  <div className="relative flex h-full flex-col justify-between p-4">
                    <p className="text-concrete-300 text-xs tracking-[0.25em] uppercase">
                      @{post.platform.toLowerCase()} / demo
                    </p>
                    <div>
                      <h3 className="font-bebas text-street-white text-[2.35rem] leading-[0.88] uppercase md:text-[2.65rem]">
                        {post.title}
                      </h3>
                      <p className="text-concrete-300 mt-3 text-sm leading-relaxed">
                        {post.caption}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  <motion.div
                    className={`${homeMetricTileClasses} p-3`}
                    initial={reduced ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <p className="text-concrete-500 text-[11px] tracking-[0.25em] uppercase">
                      {post.metrics.primaryLabel}
                    </p>
                    <p className="font-bebas text-street-white mt-2 text-3xl uppercase">
                      {post.metrics.primaryValue}
                    </p>
                  </motion.div>
                  <motion.div
                    className={`${homeMetricTileClasses} p-3`}
                    initial={reduced ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.28 }}
                  >
                    <p className="text-concrete-500 text-[11px] tracking-[0.25em] uppercase">
                      {post.metrics.secondaryLabel}
                    </p>
                    <p className="font-bebas text-street-white mt-2 text-3xl uppercase">
                      {post.metrics.secondaryValue}
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
