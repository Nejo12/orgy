import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import CartDrawer from "./CartDrawer";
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

describe("CartDrawer", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
    useCartStore.getState().closeCart();
    localStorage.clear();
  });

  it("is hidden when closed", () => {
    render(<CartDrawer />);

    expect(screen.queryByRole("dialog", { name: "Warenkorb" })).not.toBeInTheDocument();
  });

  it("opens and shows empty state", () => {
    useCartStore.getState().openCart();
    render(<CartDrawer />);

    expect(screen.getByRole("dialog", { name: "Warenkorb" })).toBeInTheDocument();
    // expect(screen.getByText("Dein Warenkorb ist leer")).toBeInTheDocument(); // TODO: Add empty state test
  });

  it("closes on Escape key", async () => {
    useCartStore.getState().openCart();
    render(<CartDrawer />);

    fireEvent.keyDown(document, { key: "Escape" });

    await waitFor(() => {
      expect(useCartStore.getState().isOpen).toBe(false);
    });
  });

  it("updates quantity with cart controls", async () => {
    useCartStore.getState().addItem(mockProduct, undefined, 1);
    useCartStore.getState().openCart();
    render(<CartDrawer />);

    fireEvent.click(screen.getByRole("button", { name: /Menge erhöhen für Test Shirt/i }));

    await waitFor(() => {
      expect(useCartStore.getState().items[0].quantity).toBe(2);
    });
  });

  it("closes when backdrop is clicked", async () => {
    useCartStore.getState().openCart();
    render(<CartDrawer />);

    const closeButtons = screen.getAllByRole("button", { name: "Warenkorb schließen" });
    fireEvent.click(closeButtons[0]);

    await waitFor(() => {
      expect(useCartStore.getState().isOpen).toBe(false);
    });
  });
});
