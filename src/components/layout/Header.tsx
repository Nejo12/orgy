"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Menu, X, Search, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore, selectCartItemCount } from "@/store/cartStore";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const cartItemCount = useCartStore(selectCartItemCount);

  const navigation = [
    { name: "Shop", href: "/produkte" },
    { name: "Bekleidung", href: "/produkte/bekleidung" },
    { name: "Caps & Mützen", href: "/produkte/caps" },
    { name: "Musik", href: "/produkte/musik" },
    { name: "Filme", href: "/produkte/filme" },
    { name: "Accessoires", href: "/produkte/accessoires" },
  ];

  return (
    <header className="bg-street-black/95 border-concrete-800 fixed top-0 z-40 w-full border-b backdrop-blur-md">
      {/* Announcement Bar */}
      <div className="bg-street-red py-2 text-center">
        <p className="text-street-white text-sm font-bold tracking-wider uppercase">
          Kostenloser Versand ab €50 | Sichere Bezahlung
        </p>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            className="text-street-white hover:text-street-red transition-colors lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <h1 className="font-bebas text-street-red hover:text-street-yellow text-3xl transition-colors md:text-4xl">
              STREETSHOP.AT
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-street-white hover:text-street-red text-sm font-semibold tracking-wider uppercase transition-colors"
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
              className="text-street-white hover:text-street-red hidden transition-colors md:block"
            >
              <User size={22} />
            </Link>

            {/* Cart */}
            <Link
              href="/warenkorb"
              className="text-street-white hover:text-street-red relative transition-colors"
              aria-label={`Warenkorb${cartItemCount > 0 ? `, ${cartItemCount} Artikel` : ""}`}
            >
              <ShoppingCart size={22} />
              {/* Cart Count Badge */}
              {cartItemCount > 0 && (
                <span className="bg-street-red absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-bold text-white">
                  {cartItemCount}
                </span>
              )}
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
                className="bg-concrete-900 border-concrete-700 text-street-white focus:border-street-red w-full border-2 px-4 py-3 focus:outline-none"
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
            className="bg-street-black/98 fixed inset-0 top-[calc(56px+40px)] z-50 backdrop-blur-lg lg:hidden"
          >
            <nav className="container mx-auto px-4 py-8">
              <div className="flex flex-col gap-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-bebas text-street-white hover:text-street-red text-2xl uppercase transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  href="/konto"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-bebas text-street-white hover:text-street-red text-2xl uppercase transition-colors"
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
