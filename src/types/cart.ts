/**
 * Shopping cart related TypeScript types
 */

import type { Product, ProductVariant } from "./product";

export interface CartItem {
  productId: string;
  variantId?: string;
  name: string;
  slug: string;
  price: number;
  quantity: number;
  image?: {
    url: string;
    alt: string;
  };
  variant?: {
    size?: string;
    color?: string;
    sku: string;
  };
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
}

export interface CartState extends Cart {
  isOpen: boolean;
  discountCode: {
    code: string;
    type: "percentage" | "fixed";
    value: number;
  } | null;

  // Actions
  calculateTotals: () => void;
  addItem: (product: Product, variant?: ProductVariant, quantity?: number) => void;
  removeItem: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  applyDiscountCode: (code: { code: string; type: "percentage" | "fixed"; value: number }) => void;
  removeDiscountCode: () => void;
  getItemCount: () => number;
  isInCart: (productId: string, variantId?: string) => boolean;
  getCartItem: (productId: string, variantId?: string) => CartItem | undefined;
}

export interface DiscountCode {
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minOrderValue?: number;
  expiresAt?: string;
  usageLimit?: number;
  usageCount?: number;
}

export interface ShippingMethod {
  id: string;
  name: string;
  description: string;
  price: number;
  estimatedDays: string; // e.g., "3-5 Werktage"
  freeThreshold?: number; // Free shipping above this amount
}

// Cart validation errors
export type CartError =
  | "item_out_of_stock"
  | "insufficient_stock"
  | "invalid_discount_code"
  | "minimum_order_not_met"
  | "item_not_found";

export interface CartValidationResult {
  valid: boolean;
  errors: Array<{
    type: CartError;
    itemId?: string;
    message: string;
  }>;
}
