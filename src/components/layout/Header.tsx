"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";
import { CartDrawer, CartIcon } from "@/components/cart";
import { smoothEasing } from "@/lib/animations";

/* ─── Animated hamburger → X icon ─── */
function HamburgerIcon({ open }: { open: boolean }) {
  const dur = 0.5;
  const ease = [0.25, 1, 0.35, 1] as const;
  // Use CSS transforms via style — SVG presentation attrs (x/y) can't be animated by Framer Motion
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      style={{ display: "block", overflow: "visible" }}
    >
      {/* Top line → rotates +45° down to center */}
      <motion.line
        x1="3"
        y1="4.5"
        x2="17"
        y2="4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        style={{ transformBox: "fill-box", transformOrigin: "center" } as React.CSSProperties}
        animate={open ? { rotate: 45, translateY: 5.5 } : { rotate: 0, translateY: 0 }}
        transition={{ duration: dur, ease }}
      />
      {/* Middle line → slides right + fades */}
      <motion.line
        x1="3"
        y1="10"
        x2="17"
        y2="10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        animate={open ? { translateX: 14, opacity: 0 } : { translateX: 0, opacity: 1 }}
        transition={{ duration: dur * 0.65, ease }}
      />
      {/* Bottom line → rotates -45° up to center */}
      <motion.line
        x1="3"
        y1="15.5"
        x2="17"
        y2="15.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        style={{ transformBox: "fill-box", transformOrigin: "center" } as React.CSSProperties}
        animate={open ? { rotate: -45, translateY: -5.5 } : { rotate: 0, translateY: 0 }}
        transition={{ duration: dur, ease }}
      />
    </svg>
  );
}

/* ─── Border tracer: draws the menu panel outline after the middle line slides out ─── */
function BorderTracer() {
  return (
    <svg
      aria-hidden
      style={{
        position: "absolute",
        inset: -1,
        width: "calc(100% + 2px)",
        height: "calc(100% + 2px)",
        pointerEvents: "none",
        zIndex: 10,
        overflow: "visible",
      }}
    >
      <motion.rect
        x={1}
        y={1}
        width="calc(100% - 2px)"
        height="calc(100% - 2px)"
        fill="none"
        stroke="#E31E24"
        strokeWidth={1.5}
        strokeLinecap="square"
        pathLength={1}
        initial={{ strokeDasharray: "1", strokeDashoffset: 1, opacity: 1 }}
        animate={{ strokeDashoffset: [1, 0, 0], opacity: [1, 1, 0] }}
        transition={{
          duration: 1.1,
          delay: 0.22,
          ease: [0.4, 0, 0.2, 1],
          times: [0, 0.72, 1],
        }}
      />
    </svg>
  );
}

const navigation = [
  { name: "Shop", href: "/produkte" },
  { name: "Bekleidung", href: "/produkte?category=bekleidung" },
  { name: "Caps & Mützen", href: "/produkte?category=caps" },
  { name: "Musik", href: "/produkte?category=musik" },
  { name: "Filme", href: "/produkte?category=filme" },
  { name: "Accessoires", href: "/produkte?category=accessoires" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const panelTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.34, ease: smoothEasing };
  const sweepTransition = prefersReducedMotion
    ? undefined
    : { duration: 7, ease: "linear" as const, repeat: Infinity };
  const buttonMotion = prefersReducedMotion ? {} : { whileHover: { y: -1, scale: 1.03 } };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen && !searchOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [mobileMenuOpen, searchOpen]);

  // No body overflow lock needed — scrollbar-gutter: stable prevents layout shift

  const toggleMobileMenu = () => {
    setMobileMenuOpen((cur) => {
      const next = !cur;
      if (next) setSearchOpen(false);
      return next;
    });
  };
  const toggleSearch = () => {
    setSearchOpen((cur) => {
      const next = !cur;
      if (next) setMobileMenuOpen(false);
      return next;
    });
  };

  return (
    <header
      className="fixed top-0 z-50 w-full"
      style={{
        backgroundColor: "#080808",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid rgba(255,255,255,0.04)",
        transition: "border-color 0.4s",
      }}
    >
      {/* Subtle red top glow */}
      <div
        aria-hidden
        className="via-street-red/40 pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent"
      />

      {/* ── Announcement Bar ── */}
      <div
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(90deg, #C4151C 0%, #E31E24 45%, rgba(255,198,0,0.55) 100%)",
          borderBottom: "1px solid rgba(0,0,0,0.2)",
        }}
      >
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden
            className="absolute inset-y-0 left-[-30%] w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            animate={{ x: ["0%", "320%"] }}
            transition={sweepTransition}
          />
        )}
        <p className="relative px-4 py-[0.45rem] text-center text-[0.65rem] font-bold tracking-[0.3em] text-white uppercase">
          Kostenloser Versand ab €50 &nbsp;|&nbsp; Sichere Bezahlung
        </p>
      </div>

      {/* ── Main Nav Bar ── */}
      <div className="relative mx-auto" style={{ maxWidth: 1440, padding: "0 1.5rem" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            minHeight: "3.75rem",
            gap: "1rem",
          }}
        >
          {/* ── LEFT: menu toggle + desktop nav ── */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            {/* Mobile hamburger */}
            <motion.button
              type="button"
              onClick={toggleMobileMenu}
              aria-label={mobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
              animate={{
                borderColor: mobileMenuOpen ? "rgba(227,30,36,0.55)" : "rgba(255,255,255,0.1)",
                backgroundColor: mobileMenuOpen ? "rgba(227,30,36,0.1)" : "rgba(255,255,255,0.04)",
                color: mobileMenuOpen ? "#E31E24" : "#d0d0d0",
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                border: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(255,255,255,0.04)",
                cursor: "pointer",
                flexShrink: 0,
                outline: "none",
                position: "relative",
                zIndex: 60,
              }}
            >
              <HamburgerIcon open={mobileMenuOpen} />
            </motion.button>

            {/* Desktop nav */}
            <nav className="hidden lg:flex" style={{ alignItems: "center", gap: "0.125rem" }}>
              {navigation.map((navItem) => (
                <Link
                  key={navItem.name}
                  href={navItem.href}
                  className="group"
                  style={{
                    position: "relative",
                    padding: "0.4rem 0.875rem",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#666",
                    textDecoration: "none",
                    transition: "color 0.25s",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color = "#e0e0e0")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color = "#666")
                  }
                >
                  <span
                    className="absolute inset-x-2 bottom-0 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    style={{
                      background:
                        "linear-gradient(90deg, #E31E24, rgba(255,198,0,0.6), transparent)",
                    }}
                  />
                  {navItem.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* ── CENTER: Logo ── */}
          <Link
            href="/"
            style={{ textDecoration: "none", display: "flex", justifyContent: "center" }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.1rem",
              }}
            >
              {/* Wordmark */}
              <span
                style={{
                  fontFamily: "var(--font-bebas), Impact, sans-serif",
                  fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                  lineHeight: 1,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  background: "linear-gradient(135deg, #FAFAFA 0%, #a0a0a0 60%, #FAFAFA 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  transition: "filter 0.3s",
                  filter: "drop-shadow(0 0 16px rgba(227,30,36,0))",
                  userSelect: "none",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLSpanElement).style.filter =
                    "drop-shadow(0 0 12px rgba(227,30,36,0.5))")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLSpanElement).style.filter =
                    "drop-shadow(0 0 16px rgba(227,30,36,0))")
                }
              >
                STREETSHOP
                <span style={{ WebkitTextFillColor: "#E31E24", color: "#E31E24" }}>.AT</span>
              </span>
              {/* Accent line */}
              <div
                style={{
                  width: "100%",
                  height: 1,
                  background:
                    "linear-gradient(90deg, transparent, rgba(227,30,36,0.5), rgba(255,198,0,0.3), transparent)",
                }}
              />
            </div>
          </Link>

          {/* ── RIGHT: icon actions ── */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              justifyContent: "flex-end",
            }}
          >
            {/* Search */}
            <motion.button
              type="button"
              onClick={toggleSearch}
              aria-label={searchOpen ? "Suche schließen" : "Suche öffnen"}
              aria-expanded={searchOpen}
              aria-controls="site-header-search"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.93 }}
              {...buttonMotion}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                border: `1px solid ${searchOpen ? "rgba(227,30,36,0.4)" : "rgba(255,255,255,0.1)"}`,
                background: searchOpen ? "rgba(227,30,36,0.1)" : "rgba(255,255,255,0.04)",
                color: searchOpen ? "#E31E24" : "#a0a0a0",
                cursor: "pointer",
                transition: "background 0.25s, color 0.25s, border-color 0.25s",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                const b = e.currentTarget as HTMLButtonElement;
                b.style.borderColor = "rgba(227,30,36,0.4)";
                b.style.background = "rgba(227,30,36,0.08)";
                b.style.color = "#E31E24";
              }}
              onMouseLeave={(e) => {
                const b = e.currentTarget as HTMLButtonElement;
                b.style.borderColor = searchOpen ? "rgba(227,30,36,0.4)" : "rgba(255,255,255,0.1)";
                b.style.background = searchOpen ? "rgba(227,30,36,0.1)" : "rgba(255,255,255,0.04)";
                b.style.color = searchOpen ? "#E31E24" : "#a0a0a0";
              }}
            >
              <Search size={17} />
            </motion.button>

            {/* Cart */}
            <CartIcon />
          </div>
        </div>

        {/* ── Search panel ── */}
        <AnimatePresence initial={false}>
          {searchOpen && (
            <motion.div
              id="site-header-search"
              initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={panelTransition}
              style={{ overflow: "hidden", paddingBottom: "1rem" }}
            >
              <div
                style={{
                  background: "rgba(8,8,8,0.99)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  padding: "1rem 1.25rem",
                }}
              >
                <label htmlFor="header-search-input" className="sr-only">
                  Suche nach Produkten
                </label>
                {/* Top row */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    borderBottom: "1px solid rgba(227,30,36,0.2)",
                    paddingBottom: "0.875rem",
                  }}
                >
                  <Search size={18} style={{ color: "#E31E24", flexShrink: 0 }} aria-hidden />
                  <input
                    id="header-search-input"
                    type="search"
                    placeholder="Produkte, Musik, Accessoires suchen..."
                    autoFocus
                    className="header-search-input"
                    style={{
                      flex: 1,
                      background: "transparent",
                      border: "none",
                      outline: "none",
                      fontSize: "1.05rem",
                      color: "#e0e0e0",
                      fontFamily: "var(--font-inter), sans-serif",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "0.58rem",
                      fontWeight: 700,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#2a2a2a",
                      border: "1px solid rgba(255,255,255,0.07)",
                      padding: "0.2rem 0.5rem",
                      flexShrink: 0,
                    }}
                  >
                    ESC
                  </span>
                </div>
                {/* Bottom hint row */}
                <div
                  style={{
                    marginTop: "0.625rem",
                    display: "flex",
                    gap: "1rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.6rem",
                      color: "rgba(255,255,255,0.2)",
                      letterSpacing: "0.1em",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.35rem",
                    }}
                  >
                    ↑↓ navigieren
                  </span>
                  <span
                    style={{
                      fontSize: "0.6rem",
                      color: "rgba(255,255,255,0.2)",
                      letterSpacing: "0.1em",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.35rem",
                    }}
                  >
                    ↵ öffnen
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu-root"
            style={{ position: "fixed", inset: 0, zIndex: 49, pointerEvents: "none" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={
              prefersReducedMotion ? { duration: 0 } : { duration: 0.48, ease: [0.22, 1, 0.36, 1] }
            }
          >
            {/* Backdrop */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.75)",
                backdropFilter: "blur(3px)",
                pointerEvents: "auto",
              }}
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Menu panel — synced with backdrop, offset below header */}
            <motion.div
              id="mobile-navigation"
              role="navigation"
              aria-label="Hauptnavigation"
              initial={prefersReducedMotion ? false : { y: -8, clipPath: "inset(0 0 100% 0)" }}
              animate={{ y: 0, clipPath: "inset(0 0 0% 0)" }}
              exit={prefersReducedMotion ? {} : { y: -4, clipPath: "inset(0 0 100% 0)" }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.48, ease: [0.22, 1, 0.36, 1] }
              }
              style={{
                position: "absolute",
                top: "6.5rem",
                left: "1rem",
                right: "1rem",
                maxWidth: "28rem",
                zIndex: 51,
                background: "rgba(10,10,10,0.98)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(24px)",
                padding: "0.5rem",
                boxShadow: "0 24px 60px rgba(0,0,0,0.7)",
                pointerEvents: "auto",
              }}
            >
              {/* Border tracer — SVG that draws the panel outline, triggered after middle line slides out */}
              {!prefersReducedMotion && <BorderTracer />}

              <nav style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                {navigation.map((navItem, idx) => (
                  <motion.div
                    key={navItem.name}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 8 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.38, delay: 0.06 + idx * 0.055, ease: [0.22, 1, 0.36, 1] }
                    }
                  >
                    <Link
                      href={navItem.href}
                      onClick={() => setMobileMenuOpen(false)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0.875rem 1rem",
                        fontFamily: "var(--font-bebas), Impact, sans-serif",
                        fontSize: "1.5rem",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#c0c0c0",
                        textDecoration: "none",
                        borderBottom: "1px solid rgba(255,255,255,0.04)",
                        transition: "color 0.2s, background 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        const a = e.currentTarget as HTMLAnchorElement;
                        a.style.color = "#FAFAFA";
                        a.style.background = "rgba(255,255,255,0.02)";
                      }}
                      onMouseLeave={(e) => {
                        const a = e.currentTarget as HTMLAnchorElement;
                        a.style.color = "#c0c0c0";
                        a.style.background = "transparent";
                      }}
                    >
                      <span>{navItem.name}</span>
                      <span
                        style={{
                          fontSize: "0.6rem",
                          fontWeight: 700,
                          letterSpacing: "0.3em",
                          textTransform: "uppercase",
                          color: "#383838",
                        }}
                      >
                        →
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer />
    </header>
  );
}
