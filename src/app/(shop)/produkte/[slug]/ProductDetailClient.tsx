"use client";

import { useState } from "react";
import { VariantSelector, QuantitySelector } from "@/components/product";
import { Button } from "@/components/ui";
import { ProductVariant } from "@/types";

interface ProductDetailClientProps {
  variants: ProductVariant[];
  totalStock: number;
  isOutOfStock: boolean;
}

export default function ProductDetailClient({
  variants,
  totalStock,
  isOutOfStock,
}: ProductDetailClientProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    variants.find((v) => v.stock > 0)
  );
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (!selectedVariant) return;
    console.log("Add to cart:", {
      variant: selectedVariant,
      quantity,
    });
    // TODO: Implement cart functionality
  };

  return (
    <>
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
          <label className="text-street-white mb-2 block text-sm font-bold uppercase">Anzahl</label>
          <QuantitySelector
            quantity={quantity}
            onChange={setQuantity}
            min={1}
            max={selectedVariant?.stock || totalStock}
          />
        </div>
      )}

      {/* Add to Cart Button */}
      <div className="mb-8 flex gap-4">
        <Button
          variant="primary"
          size="lg"
          className="flex-1"
          disabled={isOutOfStock || !selectedVariant}
          onClick={handleAddToCart}
        >
          {isOutOfStock ? "Ausverkauft" : "In den Warenkorb"}
        </Button>
        <Button variant="secondary" size="lg" className="aspect-square w-14 p-0">
          <span className="text-xl">♡</span>
        </Button>
      </div>
    </>
  );
}
