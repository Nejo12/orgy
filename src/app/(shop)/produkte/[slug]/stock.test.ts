import { describe, expect, it } from "vitest";
import type { Product } from "@/types";
import { getProductStockState } from "./stock";

function buildProduct(overrides: Partial<Product> = {}): Product {
  return {
    _id: "product-1",
    _type: "product",
    _createdAt: "2026-01-01",
    _updatedAt: "2026-01-01",
    _rev: "rev-1",
    id: "product-1",
    name: "Test Product",
    slug: "test-product",
    price: 19.99,
    images: [],
    featured: false,
    status: "active",
    ...overrides,
  };
}

describe("getProductStockState", () => {
  it("keeps products without variants purchasable unless explicitly sold out", () => {
    const product = buildProduct({ variants: [] });

    const stock = getProductStockState(product);

    expect(stock.hasVariantStock).toBe(false);
    expect(stock.totalStock).toBeNull();
    expect(stock.isOutOfStock).toBe(false);
  });

  it("marks products with variants and zero stock as sold out", () => {
    const product = buildProduct({
      variants: [
        { sku: "SKU-1", stock: 0 },
        { sku: "SKU-2", stock: 0 },
      ],
    });

    const stock = getProductStockState(product);

    expect(stock.hasVariantStock).toBe(true);
    expect(stock.totalStock).toBe(0);
    expect(stock.isOutOfStock).toBe(true);
  });

  it("respects explicit soldout status even without variants", () => {
    const product = buildProduct({ status: "soldout", variants: [] });

    const stock = getProductStockState(product);

    expect(stock.isOutOfStock).toBe(true);
  });
});
