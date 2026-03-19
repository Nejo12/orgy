"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Search } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CartDrawer, CartIcon } from "@/components/cart";
import { smoothEasing } from "@/lib/animations";

const navigation = [
  { name: "Shop", href: "/produkte" },
  { name: "Bekleidung", href: "/produkte?category=bekleidung" },
  { name: "Caps & Mützen", href: "/produkte?category=caps" },
  { name: "Musik", href: "/produkte?category=musik" },
  { name: "Filme", href: "/produkte?category=filme" },
  { name: "Accessoires", href: "/produkte?category=accessoires" },
];

const iconButtonClasses =
  "relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/[0.04] text-street-white shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_16px_30px_rgba(0,0,0,0.24)] transition-all duration-300 hover:border-street-red/60 hover:bg-street-red/10 hover:text-street-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-street-red/60 focus-visible:ring-offset-0";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const panelTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.34, ease: smoothEasing };
  const sweepTransition = prefersReducedMotion
    ? undefined
    : { duration: 7, ease: "linear" as const, repeat: Infinity };
  const buttonMotion = prefersReducedMotion ? {} : { whileHover: { y: -1, scale: 1.03 } };

  useEffect(() => {
    if (!mobileMenuOpen && !searchOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileMenuOpen, searchOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((current) => {
      const next = !current;
      if (next) {
        setSearchOpen(false);
      }
      return next;
    });
  };

  const toggleSearch = () => {
    setSearchOpen((current) => {
      const next = !current;
      if (next) {
        setMobileMenuOpen(false);
      }
      return next;
    });
  };

  return (
    <header className="bg-street-black/80 fixed top-0 z-40 w-full overflow-visible border-b border-white/10 backdrop-blur-xl">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(227,30,36,0.18),transparent_34%)]" />
        <div className="absolute inset-y-0 right-0 w-1/3 bg-[linear-gradient(270deg,rgba(255,198,0,0.09),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      </div>

      {/* Announcement Bar */}
      <div className="relative overflow-hidden border-b border-white/10 bg-[linear-gradient(90deg,rgba(227,30,36,0.95),rgba(227,30,36,0.78),rgba(255,198,0,0.42))]">
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden
            className="absolute inset-y-0 left-[-30%] w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{ x: ["0%", "320%"] }}
            transition={sweepTransition}
          />
        )}
        <p className="text-street-white relative px-4 py-2 text-center text-[0.68rem] font-bold tracking-[0.28em] uppercase sm:text-xs">
          Kostenloser Versand ab €50 | Sichere Bezahlung
        </p>
      </div>

      {/* Main Header */}
      <div className="relative container mx-auto px-4">
        <div className="flex h-20 items-center justify-between gap-3">
          {/* Mobile Menu Button */}
          <motion.button
            type="button"
            className={`${iconButtonClasses} lg:hidden`}
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            {...buttonMotion}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            <span className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_60%)]" />
          </motion.button>

          {/* Logo */}
          <Link href="/" className="group relative flex flex-shrink-0 justify-center">
            <div className="relative flex flex-col items-center">
              <h1 className="font-bebas text-street-red group-hover:text-street-yellow text-3xl tracking-[0.14em] drop-shadow-[0_0_18px_rgba(227,30,36,0.22)] transition-all duration-300 md:text-4xl">
                STREETSHOP.AT
              </h1>
              <span className="via-street-yellow/80 group-hover:via-street-red mt-1 h-px w-16 bg-gradient-to-r from-transparent to-transparent opacity-80 transition-all duration-300 group-hover:w-24" />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 shadow-[0_18px_40px_rgba(0,0,0,0.18)] lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group text-concrete-200 hover:text-street-white relative overflow-hidden rounded-full px-4 py-2 text-sm font-semibold tracking-[0.2em] uppercase transition-colors duration-300"
              >
                <span className="absolute inset-0 rounded-full border border-transparent bg-white/[0.05] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="from-street-red via-street-yellow/80 absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-gradient-to-r to-transparent transition-transform duration-300 group-hover:scale-x-100" />
                <span className="relative">{item.name}</span>
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <motion.button
              type="button"
              onClick={toggleSearch}
              className={iconButtonClasses}
              aria-label={searchOpen ? "Suche schließen" : "Suche öffnen"}
              aria-expanded={searchOpen}
              aria-controls="site-header-search"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              {...buttonMotion}
            >
              <Search size={22} />
              <span className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_60%)]" />
            </motion.button>

            {/* Cart */}
            <CartIcon />
          </div>
        </div>

        {/* Search Bar (Expandable) */}
        <AnimatePresence initial={false}>
          {searchOpen && (
            <motion.div
              id="site-header-search"
              initial={prefersReducedMotion ? false : { height: 0, opacity: 0, y: -12 }}
              animate={{ height: "auto", opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { height: 0, opacity: 0 } : { height: 0, opacity: 0, y: -8 }
              }
              transition={panelTransition}
              className="overflow-hidden pb-5"
            >
              <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-3 shadow-[0_22px_50px_rgba(0,0,0,0.26)]">
                <label htmlFor="header-search-input" className="sr-only">
                  Suche nach Produkten
                </label>
                <div className="bg-street-black/70 flex items-center gap-3 rounded-[1.2rem] border border-white/10 px-4 py-3">
                  <Search size={18} className="text-street-red" aria-hidden />
                  <input
                    id="header-search-input"
                    type="search"
                    placeholder="Suche nach Produkten, Musik oder Accessoires..."
                    className="text-street-white placeholder:text-concrete-500 w-full bg-transparent text-sm focus:outline-none"
                    autoFocus
                  />
                  <span className="text-concrete-400 hidden rounded-full border border-white/10 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.22em] uppercase md:inline-flex">
                    Enter
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Menü schließen"
              className="bg-street-black/72 fixed inset-0 z-40 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={panelTransition}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              id="mobile-navigation"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.985 }}
              transition={panelTransition}
              className="bg-street-black/95 fixed inset-x-4 top-[7.25rem] z-50 rounded-[1.8rem] border border-white/10 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.45)] lg:hidden"
            >
              <nav className="flex flex-col gap-3">
                {navigation.map((item) => (
                  <motion.div
                    key={item.name}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.24, ease: smoothEasing }
                    }
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="group font-bebas text-street-white hover:border-street-red/60 hover:bg-street-red/10 hover:text-street-yellow flex items-center justify-between rounded-[1.35rem] border border-white/10 bg-white/[0.03] px-5 py-4 text-2xl tracking-[0.08em] uppercase transition-all duration-300"
                    >
                      <span>{item.name}</span>
                      <span className="text-concrete-500 group-hover:text-concrete-200 text-sm transition-colors duration-300">
                        Ansehen
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <CartDrawer />
    </header>
  );
}
