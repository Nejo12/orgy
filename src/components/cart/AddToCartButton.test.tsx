import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import AddToCartButton from "./AddToCartButton";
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

describe("AddToCartButton", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
    useCartStore.getState().closeCart();
    localStorage.clear();
  });

  it("adds item to cart and opens drawer", () => {
    render(<AddToCartButton product={mockProduct} />);

    fireEvent.click(screen.getByRole("button", { name: "In den Warenkorb" }));

    const state = useCartStore.getState();
    expect(state.items).toHaveLength(1);
    expect(state.items[0].productId).toBe(mockProduct._id);
    expect(state.isOpen).toBe(true);
  });

  it("does not add item when marked as out of stock", () => {
    render(<AddToCartButton product={mockProduct} isOutOfStock />);

    const button = screen.getByRole("button", { name: "Ausverkauft" });
    expect(button).toBeDisabled();

    fireEvent.click(button);

    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("shows added feedback after click", () => {
    render(<AddToCartButton product={mockProduct} openCartOnAdd={false} />);

    fireEvent.click(screen.getByRole("button", { name: "In den Warenkorb" }));

    expect(screen.getByRole("button", { name: "Hinzugefügt" })).toBeInTheDocument();
  });
});
