"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { selectCartItemCount, useCartStore } from "@/store/cartStore";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import { cartDrawerBackdropVariants, cartDrawerPanelVariants, getCartTransition } from "./motion";

export default function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen);
  const items = useCartStore((state) => state.items);
  const itemCount = useCartStore(selectCartItemCount);
  const closeCart = useCartStore((state) => state.closeCart);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCart();
      }
    };

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [closeCart, isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Warenkorb schließen"
            className="bg-street-black/70 fixed inset-0 z-[60]"
            variants={cartDrawerBackdropVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={getCartTransition(0.3, !!prefersReducedMotion)}
            onClick={closeCart}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Warenkorb"
            className="bg-street-black border-concrete-800 fixed top-0 right-0 z-[70] flex h-full w-full max-w-md flex-col border-l"
            variants={cartDrawerPanelVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={getCartTransition(0.34, !!prefersReducedMotion)}
          >
            <div className="border-concrete-800 flex items-center justify-between border-b px-4 py-4">
              <h2 className="font-bebas text-street-white text-2xl uppercase">
                Warenkorb ({itemCount})
              </h2>
              <button
                type="button"
                onClick={closeCart}
                className="text-concrete-300 hover:text-street-red transition-colors"
                aria-label="Warenkorb schließen"
              >
                <X size={20} aria-hidden />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <p className="text-street-white mb-2 text-lg font-semibold">
                  Dein Warenkorb ist leer
                </p>
                <p className="text-concrete-400 text-sm">
                  Füge ein Produkt hinzu, um hier fortzufahren.
                </p>
              </div>
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto px-4" aria-label="Warenkorb Produkte">
                  {items.map((item) => (
                    <CartItem
                      key={`${item.productId}-${item.variantId ?? "default"}`}
                      item={item}
                    />
                  ))}
                </ul>
                <div className="border-concrete-800 border-t px-4 py-4">
                  <CartSummary />
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
