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
      className="text-street-white hover:text-street-red relative transition-colors"
      aria-label={label}
      onClick={openCart}
    >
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
            className="bg-street-red absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-bold text-white"
            aria-hidden
          >
            {cartItemCount}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
