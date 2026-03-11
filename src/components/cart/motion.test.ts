import { describe, expect, it } from "vitest";
import {
  addToCartFeedbackVariants,
  cartBadgeVariants,
  cartDrawerBackdropVariants,
  cartDrawerPanelVariants,
  getCartTransition,
} from "./motion";

describe("cart motion utilities", () => {
  it("returns zero duration when reduced motion is enabled", () => {
    expect(getCartTransition(0.3, true)).toMatchObject({ duration: 0 });
  });

  it("exposes required drawer variants", () => {
    expect(cartDrawerBackdropVariants).toHaveProperty("open");
    expect(cartDrawerBackdropVariants).toHaveProperty("closed");
    expect(cartDrawerPanelVariants).toHaveProperty("open");
    expect(cartDrawerPanelVariants).toHaveProperty("closed");
  });

  it("exposes badge and feedback variants", () => {
    expect(cartBadgeVariants).toHaveProperty("animate");
    expect(addToCartFeedbackVariants).toHaveProperty("animate");
  });
});
