"use client";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";

import { useState } from "react";
import { motion } from "framer-motion";
import { VariantSelector, QuantitySelector } from "@/components/product";
import { AddToCartButton } from "@/components/cart";
import { Button } from "@/components/ui";
import { Product, ProductVariant } from "@/types";
import { smoothEasing } from "@/lib/animations";

interface ProductDetailClientProps {
  product: Product;
  variants: ProductVariant[];
  hasVariantStock: boolean;
  totalStock: number | null;
  isOutOfStock: boolean;
}

export default function ProductDetailClient({
  product,
  variants,
  hasVariantStock,
  totalStock,
  isOutOfStock,
}: ProductDetailClientProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    variants.find((v) => v.stock > 0)
  );
  const [quantity, setQuantity] = useState(1);
  const requiresVariantSelection = variants.length > 0;
  const prefersReducedMotion = useReducedMotion();

  const revealMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12, scale: 0.995 },
        whileInView: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.45, ease: smoothEasing },
        },
        viewport: { once: true, amount: 0.2 },
      };

  return (
    <motion.div {...revealMotionProps}>
      {/* Variant Selector */}
      {!isOutOfStock && variants.length > 0 && (
        <div className="mb-6">
          <VariantSelector
            variants={variants}
            selectedVariant={selectedVariant}
            onVariantChange={setSelectedVariant}
          />
        </div>
      )}

      {/* Quantity Selector */}
      {!isOutOfStock && (
        <div className="mb-8">
          <QuantitySelector
            quantity={quantity}
            onChange={setQuantity}
            min={1}
            max={selectedVariant?.stock ?? (hasVariantStock ? (totalStock ?? 1) : 99)}
          />
        </div>
      )}

      {/* Add to Cart Button */}
      <div className="mb-8 flex gap-4">
        <AddToCartButton
          product={product}
          variant={selectedVariant}
          quantity={quantity}
          isOutOfStock={isOutOfStock || (requiresVariantSelection && !selectedVariant)}
          size="lg"
          className="flex-1"
        />
        <Button variant="secondary" size="lg" className="aspect-square w-14 p-0">
          <span className="text-xl">♡</span>
        </Button>
      </div>
    </motion.div>
  );
}
