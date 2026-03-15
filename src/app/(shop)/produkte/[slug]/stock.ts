import type { Product } from "@/types";

export interface ProductStockState {
  hasVariantStock: boolean;
  totalStock: number | null;
  isOutOfStock: boolean;
}

export function getProductStockState(product: Product): ProductStockState {
  const variants = product.variants ?? [];
  const hasVariantStock = variants.length > 0;
  const totalStock = hasVariantStock
    ? variants.reduce((sum, variant) => sum + Math.max(0, variant.stock ?? 0), 0)
    : null;

  const isOutOfStock = product.status === "soldout" || (hasVariantStock && (totalStock ?? 0) <= 0);

  return {
    hasVariantStock,
    totalStock,
    isOutOfStock,
  };
}
