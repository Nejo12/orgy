"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";
import { ArrowUpRight, MapPin, Ticket } from "lucide-react";
import type { UpcomingShow, UpcomingShowsSectionData } from "@/data/upcomingShows";
import {
  homeCtaBaseClasses,
  homeCtaClasses,
  homeEyebrowAccentClasses,
  homeEyebrowClasses,
  homeSectionCopyClasses,
  homeSectionHeadingClasses,
  homeSectionShellClasses,
  homeSectionPanelClasses,
  homeSoftHoverClasses,
} from "./styles";

interface UpcomingShowsSectionProps {
  content: UpcomingShowsSectionData;
}

const E = [0.22, 1, 0.36, 1] as const;

const toneConfig: Record<
  UpcomingShow["cta"]["tone"],
  { label: string; dot: string; bar: string; pill: string; pillText: string }
> = {
  live: {
    label: "On Sale",
    dot: "#E31E24",
    bar: "linear-gradient(180deg, #E31E24 0%, rgba(227,30,36,0.18) 100%)",
    pill: "border-street-red/30 bg-street-red/10 text-street-red",
    pillText: "Live",
  },
  soon: {
    label: "Almost Gone",
    dot: "#FFC600",
    bar: "linear-gradient(180deg, #FFC600 0%, rgba(255,198,0,0.12) 100%)",
    pill: "border-street-yellow/30 bg-street-yellow/10 text-street-yellow",
    pillText: "Fast ausverkauft",
  },
  "sold-out": {
    label: "Sold Out",
    dot: "rgba(255,255,255,0.25)",
    bar: "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 100%)",
    pill: "border-white/10 bg-white/[0.04] text-concrete-400",
    pillText: "Ausverkauft",
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 32, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function UpcomingShowsSection({ content }: UpcomingShowsSectionProps) {
  const reduced = useReducedMotion();
  const shows = content.shows;

  if (!shows.length) return null;

  return (
    <section
      id="upcoming-shows"
      aria-labelledby="upcoming-shows-heading"
      className={`bg-street-black ${homeSectionShellClasses}`}
    >
      {/* Ambient layers */}
      <div className="from-street-red/10 absolute inset-x-0 top-0 h-px bg-gradient-to-r via-white/40 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_40%_at_100%_0%,_rgba(227,30,36,0.13),_transparent),radial-gradient(ellipse_60%_50%_at_0%_100%,_rgba(255,255,255,0.04),_transparent),linear-gradient(180deg,_rgba(11,11,11,0.97),_rgba(8,8,8,1))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(ellipse_60%_100%_at_50%_100%,_rgba(227,30,36,0.07),_transparent)] blur-2xl" />

      <div className="relative container mx-auto px-4">
        {/* ── Header */}
        <motion.div
          className="mb-16 flex flex-col gap-10 md:mb-20 md:flex-row md:items-end md:justify-between"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: E }}
        >
          <div className="max-w-2xl">
            <p className={homeEyebrowClasses}>
              <span className={homeEyebrowAccentClasses} />
              {content.sectionLabel}
              <span className="text-concrete-600 ml-3 font-mono text-[10px] tracking-widest">
                {shows.length.toString().padStart(2, "0")}
              </span>
            </p>
            <h2 id="upcoming-shows-heading" className={homeSectionHeadingClasses}>
              {content.heading}
            </h2>
            <p className={homeSectionCopyClasses}>{content.supportingCopy}</p>
          </div>

          <div className={`${homeSectionPanelClasses} ${homeSoftHoverClasses} max-w-xs`}>
            <p className="text-concrete-500 text-[10px] font-semibold tracking-[0.36em] uppercase">
              Schedule Layer
            </p>
            <p className="text-concrete-300 mt-3 text-sm leading-relaxed">{content.scheduleNote}</p>
          </div>
        </motion.div>

        {/* ── Show rows */}
        <motion.div
          className="flex flex-col"
          variants={
            reduced
              ? undefined
              : { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }
          }
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.08 }}
        >
          {shows.map((show, idx) => {
            const tone = toneConfig[show.cta.tone];
            const isSoldOut = show.cta.tone === "sold-out";
            const isTicket = show.cta.kind === "tickets" && show.cta.href;

            return (
              <motion.article
                key={show.id}
                variants={reduced ? undefined : rowVariants}
                transition={{ duration: 0.7, ease: E }}
                className="group relative"
              >
                {/* Separator line */}
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.07) 20%, rgba(255,255,255,0.07) 80%, transparent 100%)",
                  }}
                />

                {/* Card body */}
                <motion.div
                  className="relative overflow-hidden py-7 md:py-8"
                  whileHover={reduced ? undefined : { backgroundColor: "rgba(255,255,255,0.015)" }}
                  transition={{ duration: 0.4, ease: E }}
                  style={{ cursor: isTicket ? "pointer" : "default" }}
                >
                  {/* Left status bar — slides in on hover */}
                  <motion.div
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-0 w-[3px]"
                    style={{ background: tone.bar }}
                    initial={{ scaleY: 0, originY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 + idx * 0.12, ease: E }}
                  />

                  {/* Hover glow sweep */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(227,30,36,0.035) 0%, transparent 55%)",
                    }}
                  />

                  <div className="relative grid grid-cols-[auto_1fr] gap-x-6 gap-y-5 md:grid-cols-[5rem_auto_1fr_auto] md:items-center md:gap-x-10">
                    {/* ── Index number */}
                    <div className="hidden md:flex md:items-center md:justify-center">
                      <span
                        className="font-bebas text-[2.6rem] leading-none tabular-nums"
                        style={{
                          color: isSoldOut ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.12)",
                          transition: "color 0.4s",
                        }}
                      >
                        {(idx + 1).toString().padStart(2, "0")}
                      </span>
                    </div>

                    {/* ── Date block */}
                    <motion.div
                      className="flex flex-col items-center justify-center text-center"
                      style={{
                        minWidth: "5rem",
                        padding: "0.75rem 1rem",
                        border: "1px solid rgba(255,255,255,0.07)",
                        background: isSoldOut
                          ? "rgba(255,255,255,0.02)"
                          : "linear-gradient(180deg, rgba(227,30,36,0.06), rgba(10,10,10,0.6))",
                        backdropFilter: "blur(12px)",
                      }}
                      whileHover={
                        reduced
                          ? undefined
                          : {
                              borderColor: isSoldOut
                                ? "rgba(255,255,255,0.1)"
                                : "rgba(227,30,36,0.35)",
                              transition: { duration: 0.3 },
                            }
                      }
                    >
                      <time dateTime={show.date.iso} className="block">
                        <span
                          className="block text-[10px] font-bold tracking-[0.42em] uppercase"
                          style={{ color: isSoldOut ? "rgba(255,255,255,0.2)" : "#E31E24" }}
                        >
                          {show.date.month}
                        </span>
                        <span
                          className="font-bebas block text-[3.2rem] leading-none tabular-nums"
                          style={{
                            color: isSoldOut ? "rgba(255,255,255,0.3)" : "#fafafa",
                            textShadow: isSoldOut ? "none" : "0 0 32px rgba(227,30,36,0.18)",
                          }}
                        >
                          {show.date.day}
                        </span>
                        <span
                          className="mt-0.5 block text-[9px] tracking-[0.3em] uppercase"
                          style={{ color: "rgba(255,255,255,0.3)" }}
                        >
                          {show.date.weekday}
                        </span>
                      </time>
                    </motion.div>

                    {/* ── Show info */}
                    <div className="min-w-0">
                      {/* City + status row */}
                      <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
                        <span className="text-concrete-400 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.3em] uppercase">
                          <MapPin size={9} className="shrink-0" aria-hidden />
                          {show.city}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[9px] font-bold tracking-[0.3em] uppercase ${tone.pill}`}
                        >
                          <motion.span
                            aria-hidden
                            style={{
                              width: 5,
                              height: 5,
                              borderRadius: "50%",
                              background: tone.dot,
                              flexShrink: 0,
                              display: "block",
                            }}
                            animate={reduced || isSoldOut ? {} : { opacity: [1, 0.35, 1] }}
                            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                          />
                          {tone.label}
                        </span>
                      </div>

                      {/* Venue name */}
                      <h3
                        className="font-bebas uppercase transition-colors duration-300"
                        style={{
                          fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)",
                          lineHeight: 0.88,
                          color: isSoldOut ? "rgba(255,255,255,0.3)" : "#fafafa",
                          letterSpacing: "0.01em",
                        }}
                      >
                        {show.venue}
                      </h3>

                      {/* Support line */}
                      {show.support && (
                        <p
                          className="mt-2 text-sm leading-relaxed"
                          style={{ color: "rgba(255,255,255,0.35)" }}
                        >
                          {show.support}
                        </p>
                      )}
                    </div>

                    {/* ── CTA */}
                    <div className="col-span-2 flex items-center justify-start md:col-span-1 md:justify-end">
                      {isTicket ? (
                        <Link
                          href={show.cta.href!}
                          className={`${homeCtaBaseClasses} ${
                            show.cta.tone === "soon"
                              ? homeCtaClasses.accent
                              : homeCtaClasses.primary
                          } group/cta gap-2.5`}
                        >
                          <Ticket size={12} aria-hidden />
                          {show.cta.label}
                          <motion.span
                            aria-hidden
                            className="inline-flex"
                            animate={reduced ? {} : { x: [0, 2, 0] }}
                            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                          >
                            <ArrowUpRight size={12} />
                          </motion.span>
                        </Link>
                      ) : (
                        <span
                          className={`${homeCtaBaseClasses} ${homeCtaClasses.muted} cursor-not-allowed opacity-60`}
                          aria-label={`${show.venue} — ausverkauft`}
                        >
                          {show.cta.label}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Last item bottom separator */}
                {idx === shows.length - 1 && (
                  <div
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.07) 20%, rgba(255,255,255,0.07) 80%, transparent 100%)",
                    }}
                  />
                )}
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
