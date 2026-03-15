"use client";

import { useEffect, useState } from "react";

export const HOME_SECTION_NAV_ITEMS = [
  { id: "home-hero", label: "Home" },
  { id: "featured-merch", label: "Merch" },
  { id: "upcoming-shows", label: "Shows" },
  { id: "featured-release", label: "Release" },
  { id: "social-strip", label: "Social" },
  { id: "artist-legacy", label: "Legacy" },
  { id: "demo-story", label: "Story" },
] as const;

export default function HomeSectionNav() {
  const [activeSection, setActiveSection] = useState<string>(HOME_SECTION_NAV_ITEMS[0].id);

  useEffect(() => {
    const sections = HOME_SECTION_NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (section): section is HTMLElement => section !== null
    );

    if (!sections.length || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const activeEntries = entries.filter((entry) => entry.isIntersecting);

        if (!activeEntries.length) {
          return;
        }

        const nextActive = activeEntries.sort(
          (left, right) => right.intersectionRatio - left.intersectionRatio
        )[0];

        setActiveSection(nextActive.target.id);
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky top-4 z-30 -mt-4 px-4 md:top-5">
      <div className="container mx-auto">
        <nav
          aria-label="Homepage sections"
          className="border-concrete-800 bg-concrete-950/82 mx-auto flex w-full max-w-5xl items-center gap-2 overflow-x-auto border px-3 py-3 shadow-[0_28px_76px_rgba(0,0,0,0.34)] backdrop-blur-md"
        >
          {HOME_SECTION_NAV_ITEMS.map((item) => {
            const active = item.id === activeSection;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                aria-current={active ? "true" : undefined}
                className={`inline-flex shrink-0 items-center justify-center px-4 py-2.5 text-[11px] font-semibold tracking-[0.28em] uppercase transition-[background-color,color,transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 ${
                  active
                    ? "border-street-red bg-street-red text-street-white border shadow-[0_12px_28px_rgba(227,30,36,0.22)]"
                    : "border-concrete-800 text-concrete-400 hover:text-street-white bg-street-black/34 border hover:border-white/12 hover:bg-white/5"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
