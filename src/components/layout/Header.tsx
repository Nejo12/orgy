"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Menu, X, Search, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navigation = [
    { name: "Shop", href: "/produkte" },
    { name: "Bekleidung", href: "/produkte/bekleidung" },
    { name: "Caps & Mützen", href: "/produkte/caps" },
    { name: "Musik", href: "/produkte/musik" },
    { name: "Filme", href: "/produkte/filme" },
    { name: "Accessoires", href: "/produkte/accessoires" },
  ];

  return (
    <header className="fixed top-0 w-full z-40 bg-street-black/95 backdrop-blur-md border-b border-concrete-800">
      {/* Announcement Bar */}
      <div className="bg-street-red py-2 text-center">
        <p className="text-sm font-bold text-street-white uppercase tracking-wider">
          Kostenloser Versand ab €50 | Sichere Bezahlung
        </p>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-street-white hover:text-street-red transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <h1 className="font-bebas text-3xl md:text-4xl text-street-red hover:text-street-yellow transition-colors">
              STREETSHOP.AT
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-street-white hover:text-street-red font-semibold uppercase text-sm tracking-wider transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-street-white hover:text-street-red transition-colors"
            >
              <Search size={22} />
            </button>

            {/* Account */}
            <Link
              href="/konto"
              className="hidden md:block text-street-white hover:text-street-red transition-colors"
            >
              <User size={22} />
            </Link>

            {/* Cart */}
            <Link
              href="/warenkorb"
              className="relative text-street-white hover:text-street-red transition-colors"
            >
              <ShoppingCart size={22} />
              {/* Cart Count Badge */}
              <span className="absolute -top-2 -right-2 bg-street-red text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </Link>
          </div>
        </div>

        {/* Search Bar (Expandable) */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden pb-4"
            >
              <input
                type="search"
                placeholder="Suche nach Produkten..."
                className="w-full px-4 py-3 bg-concrete-900 border-2 border-concrete-700 text-street-white focus:outline-none focus:border-street-red"
                autoFocus
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 top-[calc(56px+40px)] bg-street-black/98 backdrop-blur-lg lg:hidden z-50"
          >
            <nav className="container mx-auto px-4 py-8">
              <div className="flex flex-col gap-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-2xl font-bebas text-street-white hover:text-street-red transition-colors uppercase"
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  href="/konto"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-bebas text-street-white hover:text-street-red transition-colors uppercase"
                >
                  Mein Konto
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
