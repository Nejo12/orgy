"use client";

import { ShoppingCart } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
      className="text-street-white hover:border-street-red/60 hover:bg-street-red/10 hover:text-street-red focus-visible:ring-street-red/60 relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/[0.04] shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_16px_30px_rgba(0,0,0,0.24)] transition-all duration-300 focus-visible:ring-2 focus-visible:ring-offset-0 focus-visible:outline-none"
      aria-label={label}
      onClick={openCart}
    >
      <span className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_60%)]" />
      <ShoppingCart size={22} aria-hidden />
      <AnimatePresence>
        {cartItemCount > 0 && (
          <motion.span
            key={cartItemCount}
            variants={cartBadgeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={getCartTransition(0.16, !!prefersReducedMotion)}
            className="bg-street-red border-street-black/60 absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full border px-1 text-xs font-bold text-white shadow-[0_10px_18px_rgba(227,30,36,0.38)]"
            aria-hidden
          >
            {cartItemCount}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
