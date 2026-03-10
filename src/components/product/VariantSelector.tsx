"use client";

import { ProductVariant } from "@/types";

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedVariant?: ProductVariant;
  onVariantChange: (variant: ProductVariant) => void;
}

export default function VariantSelector({
  variants,
  selectedVariant,
  onVariantChange,
}: VariantSelectorProps) {
  // Group variants by size and color
  const sizes = [...new Set(variants.map((v) => v.size).filter(Boolean))];
  const colors = [...new Set(variants.map((v) => v.color).filter(Boolean))];

  const handleSizeSelect = (size: string) => {
    const variant = variants.find(
      (v) =>
        v.size === size &&
        (selectedVariant?.color ? v.color === selectedVariant.color : true) &&
        v.stock > 0
    );
    if (variant) {
      onVariantChange(variant);
    }
  };

  const handleColorSelect = (color: string) => {
    const variant = variants.find(
      (v) =>
        v.color === color &&
        (selectedVariant?.size ? v.size === selectedVariant.size : true) &&
        v.stock > 0
    );
    if (variant) {
      onVariantChange(variant);
    }
  };

  const isVariantAvailable = (attribute: string, type: "size" | "color") => {
    return variants.some((v) => {
      if (type === "size") {
        return (
          v.size === attribute &&
          v.stock > 0 &&
          (selectedVariant?.color ? v.color === selectedVariant.color : true)
        );
      } else {
        return (
          v.color === attribute &&
          v.stock > 0 &&
          (selectedVariant?.size ? v.size === selectedVariant.size : true)
        );
      }
    });
  };

  if (variants.length === 0) return null;

  return (
    <div className="space-y-6">
      {/* Size Selector */}
      {sizes.length > 0 && (
        <div>
          <label className="text-street-white mb-3 block text-sm font-bold uppercase">
            Größe
            {selectedVariant?.size && (
              <span className="text-concrete-400 ml-2 font-normal">({selectedVariant.size})</span>
            )}
          </label>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => {
              const available = isVariantAvailable(size!, "size");
              const selected = selectedVariant?.size === size;

              return (
                <button
                  key={size}
                  onClick={() => size && handleSizeSelect(size)}
                  disabled={!available}
                  className={`border-2 px-4 py-3 text-sm font-semibold transition-all ${selected ? "border-street-red bg-street-red text-street-white" : ""} ${!selected && available ? "border-concrete-700 text-concrete-300 hover:border-street-red" : ""} ${!available ? "border-concrete-800 text-concrete-700 cursor-not-allowed line-through" : ""} `}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Color Selector */}
      {colors.length > 0 && (
        <div>
          <label className="text-street-white mb-3 block text-sm font-bold uppercase">
            Farbe
            {selectedVariant?.color && (
              <span className="text-concrete-400 ml-2 font-normal">({selectedVariant.color})</span>
            )}
          </label>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => {
              const available = isVariantAvailable(color!, "color");
              const selected = selectedVariant?.color === color;

              return (
                <button
                  key={color}
                  onClick={() => color && handleColorSelect(color)}
                  disabled={!available}
                  className={`min-w-[80px] border-2 px-4 py-3 text-sm font-semibold transition-all ${selected ? "border-street-red bg-street-red text-street-white" : ""} ${!selected && available ? "border-concrete-700 text-concrete-300 hover:border-street-red" : ""} ${!available ? "border-concrete-800 text-concrete-700 cursor-not-allowed line-through" : ""} `}
                >
                  {color}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Stock Indicator for Selected Variant */}
      {selectedVariant && (
        <div>
          {selectedVariant.stock === 0 ? (
            <p className="text-street-red text-sm font-bold">Ausverkauft</p>
          ) : selectedVariant.stock <= 5 ? (
            <p className="text-street-yellow text-sm font-bold">
              Nur noch {selectedVariant.stock} auf Lager
            </p>
          ) : (
            <p className="text-neon-green text-sm font-bold">Auf Lager</p>
          )}
        </div>
      )}
    </div>
  );
}
