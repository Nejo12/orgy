"use client";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { selectCartItemCount, useCartStore } from "@/store/cartStore";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen);
  const items = useCartStore((state) => state.items);
  const itemCount = useCartStore(selectCartItemCount);
  const closeCart = useCartStore((state) => state.closeCart);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCart();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [closeCart, isOpen]);

  const duration = prefersReducedMotion ? 0 : 0.42;
  const backdropDuration = prefersReducedMotion ? 0 : 0.3;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div key="cart-root">
          {/* Backdrop */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: backdropDuration, ease: EASE }}
            onClick={closeCart}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 55,
              background: "rgba(0,0,0,0.7)",
              backdropFilter: "blur(4px)",
            }}
          />

          {/* Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Warenkorb"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration, ease: EASE }}
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              height: "100%",
              width: "100%",
              maxWidth: 420,
              zIndex: 65,
              background: "#080808",
              borderLeft: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Header row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                height: 64,
                padding: "0 1rem",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                flexShrink: 0,
              }}
            >
              {/* Title + badge */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                <span
                  style={{
                    fontFamily: "var(--font-bebas), Impact, sans-serif",
                    fontSize: "1.5rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#fafafa",
                    lineHeight: 1,
                  }}
                >
                  Warenkorb
                </span>
                {itemCount > 0 && (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      minWidth: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: "#E31E24",
                      color: "#fff",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      lineHeight: 1,
                      padding: "0 5px",
                    }}
                  >
                    {itemCount}
                  </span>
                )}
              </div>

              {/* Close button */}
              <button
                type="button"
                onClick={closeCart}
                aria-label="Warenkorb schließen"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 40,
                  height: 40,
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "rgba(255,255,255,0.04)",
                  color: "#a0a0a0",
                  cursor: "pointer",
                  transition: "border-color 0.25s, background 0.25s, color 0.25s",
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => {
                  const b = e.currentTarget;
                  b.style.borderColor = "rgba(227,30,36,0.55)";
                  b.style.background = "rgba(227,30,36,0.1)";
                  b.style.color = "#E31E24";
                }}
                onMouseLeave={(e) => {
                  const b = e.currentTarget;
                  b.style.borderColor = "rgba(255,255,255,0.1)";
                  b.style.background = "rgba(255,255,255,0.04)";
                  b.style.color = "#a0a0a0";
                }}
              >
                <X size={16} aria-hidden />
              </button>
            </div>

            {/* Body */}
            {items.length === 0 ? (
              /* Empty state */
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  padding: "0 2rem",
                }}
              >
                <ShoppingBag
                  size={48}
                  aria-hidden
                  style={{ color: "rgba(255,255,255,0.1)", marginBottom: "1.25rem" }}
                />
                <p
                  style={{
                    fontFamily: "var(--font-bebas), Impact, sans-serif",
                    fontSize: "2rem",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#fafafa",
                    lineHeight: 1,
                    margin: 0,
                  }}
                >
                  Noch nichts hier
                </p>
                <p
                  style={{
                    color: "rgba(255,255,255,0.4)",
                    fontSize: "0.85rem",
                    marginTop: "0.5rem",
                  }}
                >
                  Dein Warenkorb ist leer.
                </p>
                <Link
                  href="/produkte"
                  onClick={closeCart}
                  style={{
                    display: "inline-block",
                    marginTop: "1.5rem",
                    padding: "0.75rem 2rem",
                    background: "#E31E24",
                    color: "#fff",
                    fontFamily: "var(--font-bebas), Impact, sans-serif",
                    fontSize: "1rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    transition: "background 0.25s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "#C4151C";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "#E31E24";
                  }}
                >
                  Jetzt shoppen
                </Link>
              </div>
            ) : (
              <>
                {/* Items list */}
                <ul
                  aria-label="Warenkorb Produkte"
                  style={{
                    flex: 1,
                    overflowY: "auto",
                    padding: "0 1rem",
                    margin: 0,
                    listStyle: "none",
                  }}
                >
                  {items.map((item) => (
                    <CartItem
                      key={`${item.productId}-${item.variantId ?? "default"}`}
                      item={item}
                    />
                  ))}
                </ul>

                {/* Footer summary */}
                <div
                  style={{
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    padding: "1rem",
                    flexShrink: 0,
                  }}
                >
                  <CartSummary />
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
