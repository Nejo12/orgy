import { act, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import Header from "./Header";
import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/types";

const mockProduct: Product = {
  _id: "product-1",
  _type: "product",
  _createdAt: "2024-01-01",
  _updatedAt: "2024-01-01",
  _rev: "rev-1",
  id: "product-1",
  name: "Test Shirt",
  slug: { current: "test-shirt", _type: "slug" },
  price: 19.99,
  images: [],
  featured: false,
  status: "active",
};

describe("Header cart badge", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
    useCartStore.getState().closeCart();
    localStorage.clear();
  });

  it("hides cart badge when cart is empty", () => {
    render(<Header />);

    const cartButton = screen.getByRole("button", { name: "Warenkorb öffnen" });
    expect(within(cartButton).queryByText(/\d+/)).not.toBeInTheDocument();
  });

  it("shows cart badge when items are in cart", () => {
    act(() => {
      useCartStore.getState().addItem(mockProduct, undefined, 2);
    });

    render(<Header />);

    const cartButton = screen.getByRole("button", {
      name: /Warenkorb öffnen, 2 Artikel im Warenkorb/i,
    });
    expect(within(cartButton).getByText("2")).toBeInTheDocument();
  });

  it("updates the badge when cart changes after render", () => {
    render(<Header />);

    act(() => {
      useCartStore.getState().addItem(mockProduct, undefined, 1);
    });

    const cartButton = screen.getByRole("button", {
      name: /Warenkorb öffnen, 1 Artikel im Warenkorb/i,
    });
    expect(within(cartButton).getByText("1")).toBeInTheDocument();
  });

  it("opens the cart drawer when cart icon is clicked", () => {
    render(<Header />);

    act(() => {
      screen.getByRole("button", { name: "Warenkorb öffnen" }).click();
    });

    expect(screen.getByRole("dialog", { name: "Warenkorb" })).toBeInTheDocument();
  });
});
