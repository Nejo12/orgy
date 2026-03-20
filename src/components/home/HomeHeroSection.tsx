"use client";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { HeroAction, HomeHeroData } from "@/data/homeHero";
import { homeCtaBaseClasses, homeCtaClasses } from "./styles";

interface HomeHeroSectionProps {
  hero: HomeHeroData;
}

const actionClasses: Record<HeroAction["variant"], string> = {
  primary: homeCtaClasses.primary,
  secondary: homeCtaClasses.secondary,
};

const cardAccent = {
  red: {
    glow: "rgba(227,30,36,0.12)",
    border: "rgba(227,30,36,0.22)",
    tag: "#E31E24",
    bar: "linear-gradient(90deg, #E31E24, transparent)",
  },
  yellow: {
    glow: "rgba(255,198,0,0.1)",
    border: "rgba(255,198,0,0.2)",
    tag: "#FFC600",
    bar: "linear-gradient(90deg, #FFC600, transparent)",
  },
} as const;

const E = [0.22, 1, 0.36, 1] as const;

/* stagger variants */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: E },
  },
};
const itemFast = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: E } },
};
const panelVariant = {
  hidden: { opacity: 0, x: 40, scale: 0.97, filter: "blur(12px)" },
  show: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.9, delay: 0.3, ease: E },
  },
};

export default function HomeHeroSection({ hero }: HomeHeroSectionProps) {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="home-hero"
      className="relative scroll-mt-24 overflow-hidden"
      style={{
        minHeight: "calc(100svh - 5.75rem)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "3rem 1rem 5rem",
      }}
    >
      {/* ── Parallax background layer ── */}
      <motion.div
        aria-hidden
        style={{ y: reduced ? 0 : bgY }}
        className="pointer-events-none absolute inset-[-10%]"
      >
        {/* Base gradient */}
        <div className="absolute inset-0 bg-[#080808]" />
        {/* Red orb TL */}
        <div className="absolute top-[8%] left-[2%] h-[55vh] w-[55vh] rounded-full bg-[radial-gradient(circle,_rgba(227,30,36,0.22),_transparent_58%)] blur-3xl" />
        {/* Yellow orb TR */}
        <div className="absolute top-[5%] right-[5%] h-[40vh] w-[40vh] rounded-full bg-[radial-gradient(circle,_rgba(255,198,0,0.12),_transparent_58%)] blur-3xl" />
        {/* Deep red bottom */}
        <div className="absolute bottom-[10%] left-[30%] h-[35vh] w-[60vh] rounded-full bg-[radial-gradient(circle,_rgba(227,30,36,0.07),_transparent_60%)] blur-3xl" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.028]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        {/* Scanline */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg,transparent,transparent 3px,#000 3px,#000 4px)",
          }}
        />
        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.7)_100%)]" />
      </motion.div>

      {/* Top/bottom hairlines */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      <div
        aria-hidden
        className="via-street-red/20 absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent to-transparent"
      />

      {/* Animated scan sweep */}
      {!reduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 h-[1px]"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(227,30,36,0.5), transparent)",
          }}
          initial={{ top: "0%", opacity: 0 }}
          animate={{ top: ["0%", "100%"], opacity: [0, 0.7, 0] }}
          transition={{ duration: 5, repeat: Infinity, repeatDelay: 8, ease: "linear" }}
        />
      )}

      {/* ── CONTENT ── */}
      <motion.div style={{ opacity: reduced ? 1 : opacity }} className="relative container mx-auto">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3.5rem",
            alignItems: "center",
          }}
          className="xl:grid-cols-[1.08fr_0.92fr] xl:gap-20"
        >
          {/* ── LEFT COLUMN ── */}
          <motion.div
            variants={reduced ? undefined : container}
            initial="hidden"
            animate="show"
            className="max-w-[64rem]"
            style={{ paddingTop: "2rem" }}
          >
            {/* Eyebrow */}
            <motion.div variants={reduced ? undefined : item}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "rgba(255,255,255,0.03)",
                  padding: "0.5rem 1rem",
                  fontSize: "0.6875rem",
                  fontWeight: 700,
                  letterSpacing: "0.34em",
                  textTransform: "uppercase",
                  color: "#a0a0a0",
                  backdropFilter: "blur(8px)",
                }}
              >
                <span
                  style={{
                    display: "block",
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#E31E24",
                    boxShadow: "0 0 18px rgba(227,30,36,0.8)",
                  }}
                />
                {hero.eyebrow}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={reduced ? undefined : item}
              style={{
                fontFamily: "var(--font-bebas), Impact, sans-serif",
                fontSize: "clamp(3.8rem, 10.5vw, 9.6rem)",
                lineHeight: 0.8,
                letterSpacing: "0.01em",
                textTransform: "uppercase",
                color: "#FAFAFA",
                margin: "1.75rem 0 0",
                maxWidth: "7em",
              }}
            >
              {/* Split headline for color accent on last word group */}
              {hero.headline.split(",").map((chunk, i, arr) => (
                <span key={i} style={{ display: "block" }}>
                  {i === arr.length - 1 ? (
                    <span style={{ color: "#E31E24" }}>{chunk}</span>
                  ) : (
                    chunk + ","
                  )}
                </span>
              ))}
            </motion.h1>

            {/* Divider */}
            <motion.div
              variants={reduced ? undefined : item}
              style={{
                marginTop: "2rem",
                height: 1,
                width: "100%",
                maxWidth: "40rem",
                background:
                  "linear-gradient(90deg, rgba(227,30,36,0.5), rgba(255,198,0,0.2), transparent)",
              }}
            />

            {/* Supporting copy */}
            <motion.p
              variants={reduced ? undefined : item}
              style={{
                marginTop: "1.5rem",
                maxWidth: "40rem",
                fontSize: "clamp(0.95rem, 1.5vw, 1.2rem)",
                lineHeight: 1.82,
                color: "rgba(255,255,255,0.62)",
              }}
            >
              {hero.supportingCopy}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={reduced ? undefined : item}
              style={{ marginTop: "2.5rem", display: "flex", flexWrap: "wrap", gap: "0.875rem" }}
            >
              {hero.actions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className={`${homeCtaBaseClasses} ${actionClasses[action.variant]}`}
                  style={{ minWidth: 200 }}
                >
                  {action.label}
                </Link>
              ))}
            </motion.div>

            {/* Micro copy card */}
            <motion.div
              variants={reduced ? undefined : item}
              style={{
                marginTop: "2.5rem",
                maxWidth: "46rem",
                padding: "1.25rem 1.75rem",
                border: "1px solid rgba(255,255,255,0.07)",
                background: "linear-gradient(180deg, rgba(22,22,22,0.9), rgba(10,10,10,0.97))",
                backdropFilter: "blur(12px)",
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                <div
                  style={{
                    flexShrink: 0,
                    marginTop: "0.2rem",
                    width: 3,
                    height: 36,
                    background: "linear-gradient(180deg, #E31E24, transparent)",
                  }}
                />
                <div>
                  <p
                    style={{
                      fontSize: "0.6rem",
                      fontWeight: 700,
                      letterSpacing: "0.35em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.28)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    Demo Story Layer
                  </p>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      lineHeight: 1.7,
                      color: "rgba(255,255,255,0.45)",
                    }}
                  >
                    {hero.microCopy}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ── RIGHT PANEL ── */}
          <motion.div
            variants={reduced ? undefined : panelVariant}
            initial="hidden"
            animate="show"
            whileHover={reduced ? undefined : { y: -4, transition: { duration: 0.4, ease: E } }}
            style={{ position: "relative", width: "100%", maxWidth: "38rem", margin: "0 auto" }}
          >
            {/* Glow behind panel */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: "-20%",
                background:
                  "radial-gradient(ellipse at center, rgba(227,30,36,0.12), transparent 65%)",
                filter: "blur(40px)",
                pointerEvents: "none",
              }}
            />

            <div
              style={{
                position: "relative",
                border: "1px solid rgba(255,255,255,0.08)",
                background: "linear-gradient(160deg, rgba(22,22,22,0.92), rgba(8,8,8,0.98))",
                backdropFilter: "blur(16px)",
                padding: "1.75rem",
                boxShadow: "0 64px 160px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04) inset",
              }}
            >
              {/* Inner top shimmer line */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  top: 0,
                  left: "10%",
                  right: "10%",
                  height: 1,
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
                }}
              />
              {/* Corner accent TL */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  top: -1,
                  left: -1,
                  width: 24,
                  height: 24,
                  borderTop: "2px solid #E31E24",
                  borderLeft: "2px solid #E31E24",
                }}
              />
              {/* Corner accent BR */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  bottom: -1,
                  right: -1,
                  width: 24,
                  height: 24,
                  borderBottom: "2px solid rgba(255,198,0,0.5)",
                  borderRight: "2px solid rgba(255,198,0,0.5)",
                }}
              />

              {/* Panel header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "1.5rem",
                }}
              >
                <div>
                  <p
                    style={{
                      fontSize: "0.6rem",
                      fontWeight: 700,
                      letterSpacing: "0.32em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.28)",
                    }}
                  >
                    Campaign Snapshot
                  </p>
                  <p
                    style={{
                      marginTop: "0.35rem",
                      fontSize: "0.75rem",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.45)",
                    }}
                  >
                    Release · Live · Merch
                  </p>
                </div>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    padding: "0.3rem 0.75rem",
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(255,255,255,0.03)",
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    letterSpacing: "0.24em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.45)",
                  }}
                >
                  <span
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: "#E31E24",
                      boxShadow: "0 0 8px rgba(227,30,36,0.7)",
                      display: "block",
                    }}
                  />
                  Live
                </span>
              </div>

              {/* Highlights row */}
              <motion.div
                variants={reduced ? undefined : container}
                initial="hidden"
                animate="show"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "0.625rem",
                  marginBottom: "1.25rem",
                }}
              >
                {hero.highlights.map((item_, idx) => (
                  <motion.div
                    key={item_.label}
                    variants={
                      reduced
                        ? undefined
                        : {
                            ...itemFast,
                            show: {
                              ...itemFast.show,
                              transition: {
                                duration: 0.5,
                                delay: 0.5 + idx * 0.08,
                                ease: E,
                              },
                            },
                          }
                    }
                    style={{
                      padding: "0.875rem 0.75rem",
                      border: "1px solid rgba(255,255,255,0.06)",
                      background: "rgba(255,255,255,0.02)",
                      textAlign: "center",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.575rem",
                        fontWeight: 600,
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                        color: "rgba(255,255,255,0.32)",
                        marginBottom: "0.4rem",
                      }}
                    >
                      {item_.label}
                    </p>
                    <p
                      style={{
                        fontFamily: "var(--font-bebas), Impact, sans-serif",
                        fontSize: "1.6rem",
                        lineHeight: 1,
                        textTransform: "uppercase",
                        color: "#fafafa",
                      }}
                    >
                      {item_.value}
                    </p>
                  </motion.div>
                ))}
              </motion.div>

              {/* Feature cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                {hero.featureCards.map((card, idx) => {
                  const accent = cardAccent[card.accent];
                  return (
                    <motion.div
                      key={card.title}
                      variants={
                        reduced
                          ? undefined
                          : {
                              ...itemFast,
                              show: {
                                ...itemFast.show,
                                transition: {
                                  duration: 0.6,
                                  delay: 0.65 + idx * 0.12,
                                  ease: E,
                                },
                              },
                            }
                      }
                      initial="hidden"
                      animate="show"
                      style={{
                        position: "relative",
                        overflow: "hidden",
                        padding: "1.25rem 1.25rem",
                        border: `1px solid ${accent.border}`,
                        background: `radial-gradient(ellipse at 0% 50%, ${accent.glow}, transparent 60%), rgba(14,14,14,0.95)`,
                        transition:
                          "transform 0.4s cubic-bezier(0.22,1,0.36,1), border-color 0.3s, box-shadow 0.4s",
                        cursor: "default",
                      }}
                      whileHover={reduced ? undefined : { y: -4, transition: { duration: 0.3 } }}
                    >
                      {/* Left accent bar */}
                      <div
                        aria-hidden
                        style={{
                          position: "absolute",
                          left: 0,
                          top: "20%",
                          bottom: "20%",
                          width: 2,
                          background: accent.bar,
                        }}
                      />

                      <div style={{ paddingLeft: "0.75rem" }}>
                        <p
                          style={{
                            fontSize: "0.575rem",
                            fontWeight: 700,
                            letterSpacing: "0.32em",
                            textTransform: "uppercase",
                            color: accent.tag,
                            marginBottom: "0.5rem",
                          }}
                        >
                          {card.title}
                        </p>
                        <p
                          style={{
                            fontFamily: "var(--font-bebas), Impact, sans-serif",
                            fontSize: "1.9rem",
                            lineHeight: 0.9,
                            textTransform: "uppercase",
                            color: "#FAFAFA",
                          }}
                        >
                          {card.title === "Release"
                            ? "Latest Drop in Motion"
                            : "Crowd Energy on Deck"}
                        </p>
                        <p
                          style={{
                            marginTop: "0.6rem",
                            fontSize: "0.75rem",
                            lineHeight: 1.6,
                            color: "rgba(255,255,255,0.42)",
                          }}
                        >
                          {card.subtitle}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom watermark */}
              <div
                style={{
                  marginTop: "1.25rem",
                  paddingTop: "1rem",
                  borderTop: "1px solid rgba(255,255,255,0.04)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.14)",
                  }}
                >
                  STREETSHOP.AT
                </span>
                <span
                  style={{
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.14)",
                  }}
                >
                  {new Date().getFullYear()}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom fade */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080808] to-transparent"
      />
    </section>
  );
}
