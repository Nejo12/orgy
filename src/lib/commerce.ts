import type { CartItem } from "@/types";

export interface CartTotalsInput {
  items: Array<Pick<CartItem, "price" | "quantity">>;
  shippingRate: number;
  freeShippingThreshold: number;
  taxRate: number;
  discount?: number;
}

export interface CartTotalsResult {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function calculateLineTotal(price: number, quantity: number): number {
  return roundCurrency(price * quantity);
}

export function calculateSubtotal(items: Array<Pick<CartItem, "price" | "quantity">>): number {
  const subtotal = items.reduce(
    (sum, item) => sum + calculateLineTotal(item.price, item.quantity),
    0
  );
  return roundCurrency(subtotal);
}

export function calculateCartTotals({
  items,
  shippingRate,
  freeShippingThreshold,
  taxRate,
  discount = 0,
}: CartTotalsInput): CartTotalsResult {
  const subtotal = calculateSubtotal(items);
  const safeDiscount = Math.max(0, discount);
  const discountedSubtotal = Math.max(0, subtotal - safeDiscount);
  const shipping =
    discountedSubtotal === 0 ? 0 : discountedSubtotal >= freeShippingThreshold ? 0 : shippingRate;
  const tax = roundCurrency(discountedSubtotal * taxRate);
  const total = roundCurrency(discountedSubtotal + shipping + tax);

  return {
    subtotal,
    shipping: roundCurrency(shipping),
    tax,
    total,
  };
}

export function toMinorUnits(amount: number): number {
  return Math.round(amount * 100);
}
