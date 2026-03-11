import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartState, CartItem, Product, ProductVariant } from "@/types";
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_COST, VAT_RATE } from "@/lib/constants";

const CART_STORAGE_KEY = "streetshop-cart";

// Helper to calculate item price
const calculateItemPrice = (item: CartItem): number => {
  return item.price * item.quantity;
};

const getItemCountFromItems = (items: CartItem[]): number => {
  return items.reduce((count, item) => count + item.quantity, 0);
};

// Helper to find cart item by product and variant
const findCartItem = (
  items: CartItem[],
  productId: string,
  variantId?: string
): CartItem | undefined => {
  return items.find((item) => item.productId === productId && item.variantId === variantId);
};

export const selectCartItemCount = (state: CartState): number => {
  return getItemCountFromItems(state.items);
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      subtotal: 0,
      shipping: 0,
      tax: 0,
      discount: 0,
      total: 0,
      discountCode: null,

      // Calculate totals based on current cart state
      calculateTotals: () => {
        const { items, discount } = get();

        const subtotal = items.reduce((sum, item) => sum + calculateItemPrice(item), 0);

        // No shipping for empty cart
        const shipping =
          subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;
        const discountAmount = discount;
        const subtotalAfterDiscount = Math.max(0, subtotal - discountAmount);
        const tax = subtotalAfterDiscount * VAT_RATE;
        const total = subtotalAfterDiscount + shipping + tax;

        set({
          subtotal,
          shipping,
          tax,
          total,
        });
      },

      // Add item to cart
      addItem: (product: Product, variant?: ProductVariant, quantity: number = 1) => {
        const { items } = get();
        const existingItem = findCartItem(items, product._id, variant?.sku);

        if (existingItem) {
          // Update quantity of existing item
          set({
            items: items.map((item) =>
              item.productId === product._id && item.variantId === variant?.sku
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          // Add new item
          const newItem: CartItem = {
            productId: product._id,
            variantId: variant?.sku,
            name: product.name,
            slug: typeof product.slug === "string" ? product.slug : product.slug.current,
            price: product.price,
            quantity,
            image: product.images[0]?.asset
              ? {
                  url: product.images[0].asset.url || "",
                  alt: product.images[0].alt || product.name,
                }
              : undefined,
            variant:
              variant && variant.sku
                ? {
                    size: variant.size,
                    color: variant.color,
                    sku: variant.sku,
                  }
                : undefined,
          };

          set({ items: [...items, newItem] });
        }

        get().calculateTotals();
      },

      // Remove item from cart
      removeItem: (productId: string, variantId?: string) => {
        set({
          items: get().items.filter(
            (item) => !(item.productId === productId && item.variantId === variantId)
          ),
        });
        get().calculateTotals();
      },

      // Update item quantity
      updateQuantity: (productId: string, quantity: number, variantId?: string) => {
        if (quantity <= 0) {
          get().removeItem(productId, variantId);
          return;
        }

        set({
          items: get().items.map((item) =>
            item.productId === productId && item.variantId === variantId
              ? { ...item, quantity }
              : item
          ),
        });
        get().calculateTotals();
      },

      // Clear entire cart
      clearCart: () => {
        set({
          items: [],
          subtotal: 0,
          shipping: 0,
          tax: 0,
          discount: 0,
          total: 0,
          discountCode: null,
        });
      },

      // Toggle cart drawer open/closed
      toggleCart: () => {
        set({ isOpen: !get().isOpen });
      },

      // Open cart drawer
      openCart: () => {
        set({ isOpen: true });
      },

      // Close cart drawer
      closeCart: () => {
        set({ isOpen: false });
      },

      // Apply discount code
      applyDiscountCode: (code: { code: string; type: "percentage" | "fixed"; value: number }) => {
        const { subtotal } = get();
        let discountAmount = 0;

        if (code.type === "percentage") {
          discountAmount = subtotal * (code.value / 100);
        } else {
          discountAmount = code.value;
        }

        set({
          discountCode: code,
          discount: discountAmount,
        });
        get().calculateTotals();
      },

      // Remove discount code
      removeDiscountCode: () => {
        set({
          discountCode: null,
          discount: 0,
        });
        get().calculateTotals();
      },

      // Get total item count
      getItemCount: () => {
        return selectCartItemCount(get());
      },

      // Check if product/variant is in cart
      isInCart: (productId: string, variantId?: string) => {
        return !!findCartItem(get().items, productId, variantId);
      },

      // Get specific cart item
      getCartItem: (productId: string, variantId?: string) => {
        return findCartItem(get().items, productId, variantId);
      },
    }),
    {
      name: CART_STORAGE_KEY,
      // Only persist items and discount code, recalculate totals on hydration
      partialize: (state: CartState) => ({
        items: state.items,
        discountCode: state.discountCode,
        discount: state.discount,
      }),
      onRehydrateStorage: () => (state: CartState | undefined) => {
        // Recalculate totals after hydration
        if (state) {
          state.calculateTotals();
        }
      },
    }
  )
);
