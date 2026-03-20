"use client";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";

import { ShoppingCart } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { selectCartItemCount, useCartStore } from "@/store/cartStore";
import { cartBadgeVariants, getCartTransition } from "./motion";

export default function CartIcon() {
  const cartItemCount = useCartStore(selectCartItemCount);
  const openCart = useCartStore((state) => state.openCart);
  const prefersReducedMotion = useReducedMotion();

  const label =
    cartItemCount > 0
      ? `Warenkorb öffnen, ${cartItemCount} Artikel im Warenkorb`
      : "Warenkorb öffnen";

  return (
    <button
      type="button"
      aria-label={label}
      onClick={openCart}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 40,
        height: 40,
        border: "1px solid rgba(255,255,255,0.1)",
        background: "rgba(255,255,255,0.04)",
        color: "#a0a0a0",
        cursor: "pointer",
        transition: "background 0.25s, color 0.25s, border-color 0.25s",
        flexShrink: 0,
        outline: "none",
      }}
      onMouseEnter={(e) => {
        const b = e.currentTarget as HTMLButtonElement;
        b.style.borderColor = "rgba(227,30,36,0.4)";
        b.style.background = "rgba(227,30,36,0.08)";
        b.style.color = "#E31E24";
      }}
      onMouseLeave={(e) => {
        const b = e.currentTarget as HTMLButtonElement;
        b.style.borderColor = "rgba(255,255,255,0.1)";
        b.style.background = "rgba(255,255,255,0.04)";
        b.style.color = "#a0a0a0";
      }}
    >
      <ShoppingCart size={17} aria-hidden />
      <AnimatePresence>
        {cartItemCount > 0 && (
          <motion.span
            key={cartItemCount}
            variants={cartBadgeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={getCartTransition(0.16, !!prefersReducedMotion)}
            className="bg-street-red border-street-black/60 absolute -top-1 -right-1 z-20 flex h-5 min-w-5 items-center justify-center rounded-full border px-1 text-xs font-bold text-white shadow-[0_10px_18px_rgba(227,30,36,0.38)]"
            aria-hidden
          >
            {cartItemCount}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
