import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { createMockCartItem, createMockOrderSnapshot, renderWithProviders } from "./utils";

function Demo() {
  return <div>Test Utility Render</div>;
}

describe("test utilities", () => {
  it("renders ui with renderWithProviders", () => {
    renderWithProviders(<Demo />);
    expect(screen.getByText("Test Utility Render")).toBeInTheDocument();
  });

  it("creates a cart item factory output", () => {
    const item = createMockCartItem({ quantity: 3 });

    expect(item.productId).toBe("product_1");
    expect(item.quantity).toBe(3);
  });

  it("creates an order snapshot factory output", () => {
    const order = createMockOrderSnapshot();

    expect(order.orderNumber).toBe("ORD-1001");
    expect(order.items[0].currency).toBe("EUR");
    expect(order.stripe.checkoutSessionId).toBe("cs_test_123");
  });
});
