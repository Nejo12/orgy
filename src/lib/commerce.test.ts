import { describe, expect, it } from "vitest";
import {
  calculateCartTotals,
  calculateLineTotal,
  calculateSubtotal,
  toMinorUnits,
} from "./commerce";

describe("commerce helpers", () => {
  it("calculates line totals", () => {
    expect(calculateLineTotal(19.99, 2)).toBe(39.98);
  });

  it("calculates subtotal for multiple items", () => {
    const subtotal = calculateSubtotal([
      { price: 20, quantity: 2 },
      { price: 5.5, quantity: 3 },
    ]);

    expect(subtotal).toBe(56.5);
  });

  it("calculates totals with shipping and tax", () => {
    const totals = calculateCartTotals({
      items: [{ price: 30, quantity: 1 }],
      shippingRate: 4.99,
      freeShippingThreshold: 50,
      taxRate: 0.2,
    });

    expect(totals).toEqual({
      subtotal: 30,
      shipping: 4.99,
      tax: 6,
      total: 40.99,
    });
  });

  it("removes shipping at free-shipping threshold and floors discount", () => {
    const totals = calculateCartTotals({
      items: [{ price: 60, quantity: 1 }],
      shippingRate: 4.99,
      freeShippingThreshold: 50,
      taxRate: 0.2,
      discount: 1000,
    });

    expect(totals).toEqual({
      subtotal: 60,
      shipping: 0,
      tax: 0,
      total: 0,
    });
  });

  it("converts euro amount to minor units", () => {
    expect(toMinorUnits(19.99)).toBe(1999);
  });
});
