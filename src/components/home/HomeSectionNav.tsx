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
    <div className="sticky top-3 z-30 -mt-4 px-4 md:top-5">
      <div className="container mx-auto">
        <nav
          aria-label="Homepage sections"
          className="mx-auto flex w-full max-w-5xl items-center gap-2 overflow-x-auto rounded-full border border-white/10 bg-[linear-gradient(180deg,rgba(19,19,19,0.86),rgba(8,8,8,0.95))] px-2.5 py-2.5 shadow-[0_28px_76px_rgba(0,0,0,0.34)] backdrop-blur-xl transition-[border-color,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [scrollbar-width:none] hover:border-white/12 hover:shadow-[0_34px_88px_rgba(0,0,0,0.4)] md:px-3 md:py-3 [&::-webkit-scrollbar]:hidden"
        >
          {HOME_SECTION_NAV_ITEMS.map((item) => {
            const active = item.id === activeSection;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                aria-current={active ? "true" : undefined}
                className={`focus-visible:ring-street-red/50 inline-flex shrink-0 items-center justify-center rounded-full px-3.5 py-2.5 text-[10px] font-semibold tracking-[0.28em] uppercase transition-[background-color,color,transform,border-color,box-shadow,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:saturate-[1.05] focus-visible:ring-2 focus-visible:outline-none md:px-4 md:text-[11px] ${
                  active
                    ? "border-street-red text-street-white border bg-[linear-gradient(180deg,rgba(239,43,49,1),rgba(198,22,29,1))] shadow-[0_12px_28px_rgba(227,30,36,0.22)] hover:shadow-[0_18px_40px_rgba(227,30,36,0.28)]"
                    : "text-concrete-400 hover:text-street-white border border-white/8 bg-white/[0.03] hover:border-white/14 hover:bg-white/[0.07] hover:shadow-[0_16px_36px_rgba(255,255,255,0.08)]"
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
