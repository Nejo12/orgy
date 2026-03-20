"use client";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export const HOME_SECTION_NAV_ITEMS = [
  { id: "home-hero", label: "Home" },
  { id: "featured-merch", label: "Merch" },
  { id: "upcoming-shows", label: "Shows" },
  { id: "featured-release", label: "Release" },
  { id: "social-strip", label: "Social" },
  { id: "artist-legacy", label: "Legacy" },
  { id: "demo-story", label: "Story" },
] as const;

const E = [0.22, 1, 0.36, 1] as const;

export default function HomeSectionNav() {
  const [activeSection, setActiveSection] = useState<string>(HOME_SECTION_NAV_ITEMS[0].id);
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number } | null>(
    null
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const el = itemRefs.current[activeSection];
    if (!el) return;
    const parent = el.closest("nav");
    if (!parent) return;
    const parentRect = parent.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    setIndicatorStyle({ left: rect.left - parentRect.left, width: rect.width });
  }, [activeSection, mounted]);

  useEffect(() => {
    const sections = HOME_SECTION_NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (s): s is HTMLElement => s !== null
    );

    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const active = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (active) setActiveSection(active.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.35, 0.6] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{
        position: "sticky",
        top: "6.75rem",
        zIndex: 30,
        padding: "0 1rem",
      }}
    >
      <div style={{ maxWidth: "88rem", margin: "0 auto" }}>
        <motion.nav
          aria-label="Homepage sections"
          initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: E, delay: 0.08 }}
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 0,
            margin: "0 auto",
            maxWidth: "fit-content",
            padding: "0.25rem",
            background: "linear-gradient(180deg, rgba(14,14,14,0.96), rgba(4,4,4,0.99))",
            border: "1px solid rgba(255,255,255,0.07)",
            backdropFilter: "blur(28px)",
            WebkitBackdropFilter: "blur(28px)",
            boxShadow:
              "0 1px 0 rgba(255,255,255,0.05) inset, 0 20px 60px rgba(0,0,0,0.55), 0 0 0 1px rgba(0,0,0,0.5)",
            overflowX: "auto",
            scrollbarWidth: "none",
          }}
        >
          {/* Sliding red pill indicator */}
          {mounted && indicatorStyle && !prefersReducedMotion && (
            <motion.div
              aria-hidden
              animate={{ left: indicatorStyle.left, width: indicatorStyle.width }}
              transition={{ duration: 0.35, ease: E }}
              style={{
                position: "absolute",
                top: "0.25rem",
                bottom: "0.25rem",
                background: "linear-gradient(180deg, #F02933, #C0141B)",
                boxShadow:
                  "0 6px 20px rgba(227,30,36,0.38), 0 0 0 1px rgba(255,255,255,0.08) inset",
                zIndex: 0,
              }}
            />
          )}

          {HOME_SECTION_NAV_ITEMS.map((item, idx) => {
            const active = item.id === activeSection;
            return (
              <motion.a
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el;
                }}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                aria-current={active ? "true" : undefined}
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, ease: E, delay: 0.1 + idx * 0.035 }}
                style={{
                  position: "relative",
                  zIndex: 1,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  padding: "0.5rem 1rem",
                  fontSize: "0.58rem",
                  fontWeight: 700,
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  color: active ? "#fff" : "rgba(255,255,255,0.35)",
                  transition: "color 0.25s",
                  outline: "none",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  userSelect: "none",
                }}
                onMouseEnter={(e) => {
                  if (!active)
                    (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.72)";
                }}
                onMouseLeave={(e) => {
                  if (!active)
                    (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.35)";
                }}
              >
                {item.label}
              </motion.a>
            );
          })}

          {/* Bottom accent gradient */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              bottom: 0,
              left: "6%",
              right: "6%",
              height: 1,
              background:
                "linear-gradient(90deg, transparent, rgba(227,30,36,0.4), rgba(255,198,0,0.18), transparent)",
              pointerEvents: "none",
            }}
          />
        </motion.nav>
      </div>
    </div>
  );
}
