"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";
import type { HomepageFooterData } from "@/data/homepageFooter";
import {
  homeCtaBaseClasses,
  homeCtaClasses,
  homeEyebrowAccentClasses,
  homeEyebrowClasses,
  homeSectionPanelClasses,
  homeSoftHoverClasses,
} from "./styles";

interface HomeDemoFooterProps {
  footer: HomepageFooterData;
}

const E = [0.22, 1, 0.36, 1] as const;

export default function HomeDemoFooter({ footer }: HomeDemoFooterProps) {
  const reduced = useReducedMotion();

  return (
    <motion.footer
      className="bg-street-black relative overflow-hidden border-t border-white/[0.07] px-4 py-14 md:px-6 md:py-16"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: E }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(12,12,12,0.98),_rgba(7,7,7,1)),radial-gradient(circle_at_top,_rgba(255,255,255,0.04),_transparent_26%),radial-gradient(circle_at_bottom_right,_rgba(227,30,36,0.08),_transparent_32%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />

      <div className="relative container mx-auto">
        <div
          className={`${homeSectionPanelClasses} ${homeSoftHoverClasses} relative flex flex-col gap-8 overflow-hidden md:flex-row md:items-end md:justify-between md:px-8`}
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
              background: "linear-gradient(180deg, #E31E24, transparent 80%)",
            }}
          />

          <div className="max-w-2xl">
            <p className={homeEyebrowClasses}>
              <span className={homeEyebrowAccentClasses} />
              Artist Platform
            </p>
            <p className="text-street-white font-bebas mt-3 text-4xl uppercase md:text-5xl xl:text-6xl">
              {footer.artistName}
            </p>
            {/* Accent underline */}
            <div
              aria-hidden
              style={{
                marginTop: "0.625rem",
                height: 1,
                width: "10rem",
                background: "linear-gradient(90deg, #E31E24, #FFC600, transparent)",
              }}
            />
            <p className="text-concrete-300 mt-4 max-w-xl text-sm leading-relaxed md:text-base">
              {footer.brandLine}
            </p>
          </div>

          <div className="flex flex-col gap-5 md:items-end">
            <nav aria-label="Artist social links" className="flex flex-wrap gap-3 md:justify-end">
              {footer.socialLinks.map((link, idx) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className={`${homeCtaBaseClasses} ${homeCtaClasses.secondary} w-full px-4 py-3 font-semibold sm:w-auto sm:min-w-[120px]`}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, ease: E, delay: 0.1 + idx * 0.06 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <p className="text-concrete-500 text-sm md:text-right">
              © {new Date().getFullYear()} {footer.artistName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
