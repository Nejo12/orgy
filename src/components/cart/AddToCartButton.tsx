"use client";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";

import { useEffect, useRef, useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { Button, type ButtonProps } from "@/components/ui";
import { useCartStore } from "@/store/cartStore";
import type { Product, ProductVariant } from "@/types";
import { addToCartFeedbackVariants, getCartTransition } from "./motion";

interface AddToCartButtonProps {
  product: Product;
  variant?: ProductVariant;
  quantity?: number;
  isOutOfStock?: boolean;
  openCartOnAdd?: boolean;
  className?: string;
  size?: ButtonProps["size"];
  onAdded?: () => void;
}

export default function AddToCartButton({
  product,
  variant,
  quantity = 1,
  isOutOfStock = false,
  openCartOnAdd = true,
  className,
  size = "md",
  onAdded,
}: AddToCartButtonProps) {
  const [showAddedState, setShowAddedState] = useState(false);
  const feedbackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (feedbackTimeoutRef.current) {
        clearTimeout(feedbackTimeoutRef.current);
      }
    };
  }, []);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    if (isOutOfStock) {
      return;
    }

    addItem(product, variant, quantity);
    if (openCartOnAdd) {
      openCart();
    }

    onAdded?.();

    setShowAddedState(true);
    if (feedbackTimeoutRef.current) {
      clearTimeout(feedbackTimeoutRef.current);
    }
    feedbackTimeoutRef.current = setTimeout(() => {
      setShowAddedState(false);
    }, 1200);
  };

  const buttonLabel = isOutOfStock
    ? "Ausverkauft"
    : showAddedState
      ? "Hinzugefügt"
      : "In den Warenkorb";

  return (
    <motion.div
      variants={addToCartFeedbackVariants}
      initial="initial"
      animate={showAddedState ? "animate" : "initial"}
      transition={getCartTransition(0.18, !!prefersReducedMotion)}
    >
      <Button
        type="button"
        variant="primary"
        size={size}
        className={className}
        disabled={isOutOfStock}
        onClick={handleClick}
        aria-label={buttonLabel}
      >
        {showAddedState && !isOutOfStock ? (
          <Check size={16} className="mr-2" aria-hidden />
        ) : (
          <ShoppingCart size={16} className="mr-2" aria-hidden />
        )}
        {buttonLabel}
      </Button>
    </motion.div>
  );
}
