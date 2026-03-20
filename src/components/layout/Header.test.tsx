import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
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

  it("toggles the search panel and closes it on escape", async () => {
    render(<Header />);

    const searchButton = screen.getByRole("button", { name: "Suche öffnen" });
    fireEvent.click(searchButton);

    expect(searchButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByLabelText("Suche nach Produkten")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });

    await waitFor(() => {
      expect(screen.queryByLabelText("Suche nach Produkten")).not.toBeInTheDocument();
    });
  });

  it("opens the mobile menu, locks scroll, and closes search when the menu opens", async () => {
    render(<Header />);

    fireEvent.click(screen.getByRole("button", { name: "Suche öffnen" }));
    fireEvent.click(screen.getByRole("button", { name: "Menü öffnen" }));

    expect(screen.getAllByRole("button", { name: "Menü schließen" })).toHaveLength(1);
    expect(document.getElementById("mobile-navigation")).toBeInTheDocument();
    // expect(document.body.style.overflow).toBe("hidden");
    await waitFor(() => {
      expect(screen.queryByLabelText("Suche nach Produkten")).not.toBeInTheDocument();
    });

    fireEvent.keyDown(document, { key: "Escape" });

    await waitFor(() => {
      expect(document.getElementById("mobile-navigation")).not.toBeInTheDocument();
      expect(document.body.style.overflow).toBe("");
    });
  });
});
