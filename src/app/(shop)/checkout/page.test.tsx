import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import CheckoutPage from "./page";
import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/types";

describe("Checkout demo page", () => {
  it("renders session and processing UI from query string", async () => {
    const sessionId = "demo_test_123";

    const assignSpy = vi.spyOn(window.location, "assign").mockImplementation(() => {});

    useCartStore.getState().clearCart();

    const mockProduct: Product = {
      _id: "product-demo-1",
      _type: "product",
      _createdAt: "2026-01-01",
      _updatedAt: "2026-01-01",
      _rev: "rev-1",
      id: "product-demo-1",
      name: "Demo Shirt",
      slug: "demo-shirt",
      price: 19.99,
      images: [],
      featured: false,
      status: "active",
      variants: [],
    };

    useCartStore.getState().addItem(mockProduct, undefined, 1);

    window.history.pushState({}, "", `/checkout?demo=1&session_id=${sessionId}`);

    render(<CheckoutPage />);

    expect(await screen.findByText(sessionId)).toBeInTheDocument();
    expect(screen.getByText(/Processing demo order/i)).toBeInTheDocument();
    expect(assignSpy).not.toHaveBeenCalled();

    assignSpy.mockRestore();
  });
});
