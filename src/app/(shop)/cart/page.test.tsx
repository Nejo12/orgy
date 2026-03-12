import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import CartPage from "./page";
import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/types";

const mockProduct: Product = {
  _id: "product-1",
  _type: "product",
  _createdAt: "2026-01-01",
  _updatedAt: "2026-01-01",
  _rev: "rev-1",
  id: "product-1",
  name: "Test Shirt",
  slug: { current: "test-shirt", _type: "slug" },
  price: 19.99,
  images: [],
  featured: false,
  status: "active",
};

describe("Cart page", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
    useCartStore.getState().closeCart();
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it("renders an empty state when no cart items exist", () => {
    render(<CartPage />);

    expect(screen.getByText("Dein Warenkorb ist leer")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Weiter einkaufen" })).toHaveAttribute(
      "href",
      "/produkte"
    );
  });

  it("starts checkout and redirects to Stripe", async () => {
    act(() => {
      useCartStore.getState().addItem(mockProduct, undefined, 2);
    });

    const fetchMock = vi.spyOn(global, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          sessionId: "cs_test_123",
          url: "https://checkout.stripe.com/c/pay_test_123",
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      )
    );

    const assignSpy = vi.spyOn(window.location, "assign").mockImplementation(() => {});

    render(<CartPage />);

    await userEvent.click(screen.getByRole("button", { name: "Sicher zur Kasse" }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/checkout",
        expect.objectContaining({ method: "POST" })
      );
      expect(assignSpy).toHaveBeenCalledWith("https://checkout.stripe.com/c/pay_test_123");
    });
  });
});
