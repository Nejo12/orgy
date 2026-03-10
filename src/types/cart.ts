/**
 * Shopping cart related TypeScript types
 */

import type { Product, ProductVariant } from "./product";

export interface CartItem {
  id: string; // Unique cart item ID
  productId: string;
  variantId: string;
  name: string;
  slug: string;
  price: number;
  quantity: number;
  image: string;
  size?: string;
  color?: string;
  maxStock: number; // Available stock for this variant
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  itemCount: number;
  currency: "EUR";
}

export interface CartState extends Cart {
  // Actions
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  applyDiscountCode: (code: string) => Promise<boolean>;
  removeDiscountCode: () => void;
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
