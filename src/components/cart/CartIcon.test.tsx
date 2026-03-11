import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import CartIcon from "./CartIcon";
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

describe("CartIcon", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
    useCartStore.getState().closeCart();
    localStorage.clear();
  });

  it("hides badge when cart is empty", () => {
    render(<CartIcon />);

    expect(screen.getByRole("button", { name: "Warenkorb öffnen" })).toBeInTheDocument();
    expect(screen.queryByText("1")).not.toBeInTheDocument();
  });

  it("shows badge with item count", () => {
    useCartStore.getState().addItem(mockProduct, undefined, 2);

    render(<CartIcon />);

    expect(
      screen.getByRole("button", { name: /Warenkorb öffnen, 2 Artikel im Warenkorb/i })
    ).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("opens cart on click", () => {
    render(<CartIcon />);

    fireEvent.click(screen.getByRole("button", { name: "Warenkorb öffnen" }));

    expect(useCartStore.getState().isOpen).toBe(true);
  });
});
