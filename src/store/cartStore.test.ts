import { describe, it, expect, beforeEach } from "vitest";
import { useCartStore, selectCartItemCount } from "./cartStore";
import type { Product, ProductVariant } from "@/types";

// Mock product data
const mockProduct: Product = {
  _id: "product-1",
  id: "product-1",
  name: "Test T-Shirt",
  slug: { current: "test-t-shirt", _type: "slug" },
  price: 29.99,
  compareAtPrice: 39.99,
  description: "A test t-shirt",
  images: [
    {
      asset: { url: "https://example.com/image.jpg", _ref: "image-1", _type: "reference" },
      alt: "Test Image",
      _type: "image",
      _key: "img-1",
    },
  ],
  category: { _ref: "cat-1", _type: "reference" },
  variants: [],
  status: "active",
  featured: false,
  _type: "product",
  _createdAt: "2024-01-01",
  _updatedAt: "2024-01-01",
  _rev: "rev-1",
};

const mockVariant: ProductVariant = {
  _key: "var-1",
  size: "M",
  color: "Black",
  sku: "TEST-M-BLACK",
  stock: 10,
};

describe("CartStore", () => {
  beforeEach(() => {
    // Reset cart before each test
    useCartStore.getState().clearCart();
    localStorage.clear();
  });

  describe("addItem", () => {
    it("should add new item to empty cart", () => {
      const { addItem, items } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 1);

      const state = useCartStore.getState();
      expect(state.items).toHaveLength(1);
      expect(state.items[0].productId).toBe("product-1");
      expect(state.items[0].quantity).toBe(1);
    });

    it("should increment quantity for existing item", () => {
      const { addItem } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 1);
      addItem(mockProduct, mockVariant, 2);

      const state = useCartStore.getState();
      expect(state.items).toHaveLength(1);
      expect(state.items[0].quantity).toBe(3);
    });

    it("should add separate items for different variants", () => {
      const { addItem } = useCartStore.getState();
      const variant2: ProductVariant = {
        ...mockVariant,
        size: "L",
        sku: "TEST-L-BLACK",
        _key: "var-2",
      };

      addItem(mockProduct, mockVariant, 1);
      addItem(mockProduct, variant2, 1);

      const state = useCartStore.getState();
      expect(state.items).toHaveLength(2);
    });

    it("should calculate totals after adding item", () => {
      const { addItem } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 2);

      const state = useCartStore.getState();
      expect(state.subtotal).toBeGreaterThan(0);
      expect(state.total).toBeGreaterThan(0);
    });
  });

  describe("removeItem", () => {
    it("should remove item from cart", () => {
      const { addItem, removeItem } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 1);
      removeItem(mockProduct._id, mockVariant.sku);

      const state = useCartStore.getState();
      expect(state.items).toHaveLength(0);
    });

    it("should recalculate totals after removing item", () => {
      const { addItem, removeItem } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 1);
      const beforeTotal = useCartStore.getState().total;

      removeItem(mockProduct._id, mockVariant.sku);

      const state = useCartStore.getState();
      expect(state.total).toBe(0);
      expect(state.total).toBeLessThan(beforeTotal);
    });
  });

  describe("updateQuantity", () => {
    it("should update item quantity", () => {
      const { addItem, updateQuantity } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 1);
      updateQuantity(mockProduct._id, 5, mockVariant.sku);

      const state = useCartStore.getState();
      expect(state.items[0].quantity).toBe(5);
    });

    it("should remove item when quantity is 0", () => {
      const { addItem, updateQuantity } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 1);
      updateQuantity(mockProduct._id, 0, mockVariant.sku);

      const state = useCartStore.getState();
      expect(state.items).toHaveLength(0);
    });

    it("should remove item when quantity is negative", () => {
      const { addItem, updateQuantity } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 1);
      updateQuantity(mockProduct._id, -1, mockVariant.sku);

      const state = useCartStore.getState();
      expect(state.items).toHaveLength(0);
    });
  });

  describe("clearCart", () => {
    it("should remove all items and reset totals", () => {
      const { addItem, clearCart } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 2);
      clearCart();

      const state = useCartStore.getState();
      expect(state.items).toHaveLength(0);
      expect(state.subtotal).toBe(0);
      expect(state.total).toBe(0);
      expect(state.discountCode).toBeNull();
    });
  });

  describe("cart drawer", () => {
    it("should toggle cart open/closed", () => {
      const { toggleCart } = useCartStore.getState();

      expect(useCartStore.getState().isOpen).toBe(false);

      toggleCart();
      expect(useCartStore.getState().isOpen).toBe(true);

      toggleCart();
      expect(useCartStore.getState().isOpen).toBe(false);
    });

    it("should open cart", () => {
      const { openCart } = useCartStore.getState();

      openCart();
      expect(useCartStore.getState().isOpen).toBe(true);
    });

    it("should close cart", () => {
      const { openCart, closeCart } = useCartStore.getState();

      openCart();
      closeCart();
      expect(useCartStore.getState().isOpen).toBe(false);
    });
  });

  describe("discount codes", () => {
    it("should apply percentage discount", () => {
      const { addItem, applyDiscountCode } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 1);
      const subtotal = useCartStore.getState().subtotal;

      applyDiscountCode({ code: "SAVE10", type: "percentage", value: 10 });

      const state = useCartStore.getState();
      expect(state.discountCode).toBeDefined();
      expect(state.discount).toBe(subtotal * 0.1);
    });

    it("should apply fixed discount", () => {
      const { addItem, applyDiscountCode } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 1);
      applyDiscountCode({ code: "SAVE5", type: "fixed", value: 5 });

      const state = useCartStore.getState();
      expect(state.discount).toBe(5);
    });

    it("should remove discount code", () => {
      const { addItem, applyDiscountCode, removeDiscountCode } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 1);
      applyDiscountCode({ code: "SAVE10", type: "percentage", value: 10 });
      removeDiscountCode();

      const state = useCartStore.getState();
      expect(state.discountCode).toBeNull();
      expect(state.discount).toBe(0);
    });
  });

  describe("helper methods", () => {
    it("should get total item count", () => {
      const { addItem, getItemCount } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 2);
      addItem(mockProduct, { ...mockVariant, sku: "TEST-L", _key: "var-2" }, 3);

      expect(getItemCount()).toBe(5);
    });

    it("should check if item is in cart", () => {
      const { addItem, isInCart } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 1);

      expect(isInCart(mockProduct._id, mockVariant.sku)).toBe(true);
      expect(isInCart("other-product", "other-sku")).toBe(false);
    });

    it("should get specific cart item", () => {
      const { addItem, getCartItem } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 3);

      const item = getCartItem(mockProduct._id, mockVariant.sku);
      expect(item).toBeDefined();
      expect(item?.quantity).toBe(3);
    });

    it("should expose selector for total item count", () => {
      const { addItem } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 2);
      addItem(mockProduct, { ...mockVariant, sku: "TEST-L", _key: "var-2" }, 1);

      expect(selectCartItemCount(useCartStore.getState())).toBe(3);
    });
  });

  describe("totals calculation", () => {
    it("should calculate shipping based on threshold", () => {
      const { addItem } = useCartStore.getState();

      // Add item with low price (should have shipping)
      addItem({ ...mockProduct, price: 10 }, mockVariant, 1);
      expect(useCartStore.getState().shipping).toBeGreaterThan(0);

      // Clear and add expensive item (should have free shipping)
      useCartStore.getState().clearCart();
      addItem({ ...mockProduct, price: 100 }, mockVariant, 1);
      expect(useCartStore.getState().shipping).toBe(0);
    });

    it("should calculate tax", () => {
      const { addItem } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 1);

      const state = useCartStore.getState();
      expect(state.tax).toBeGreaterThan(0);
    });

    it("should calculate correct total", () => {
      const { addItem } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 2);

      const state = useCartStore.getState();
      const expectedTotal = state.subtotal + state.shipping + state.tax - state.discount;
      expect(state.total).toBeCloseTo(expectedTotal, 2);
    });
  });

  describe("localStorage persistence", () => {
    it("should save cart to localStorage", () => {
      const { addItem } = useCartStore.getState();

      addItem(mockProduct, mockVariant, 2);

      const saved = localStorage.getItem("streetshop-cart");
      expect(saved).toBeDefined();

      if (saved) {
        const parsed = JSON.parse(saved);
        expect(parsed.state.items).toHaveLength(1);
      }
    });
  });
});
