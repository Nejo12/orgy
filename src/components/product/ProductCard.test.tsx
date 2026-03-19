import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "@/types";

vi.mock("next/link", () => ({
  default: ({ children, href }: { children: ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

vi.mock("next/image", () => ({
  default: ({ alt, ...props }: { alt: string }) => <img alt={alt} {...props} />,
}));

vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: { children: ReactNode; [key: string]: unknown }) => {
      const { whileHover, initial, whileInView, viewport, animate, exit, transition, ...domProps } =
        props;
      return <div {...domProps}>{children}</div>;
    },
  },
  useReducedMotion: () => false,
}));

vi.mock("@/components/cart", () => ({
  AddToCartButton: () => <button type="button">In den Warenkorb</button>,
}));

function buildProduct(overrides: Partial<Product> = {}): Product {
  return {
    _id: "product.1",
    _type: "product",
    _createdAt: "2026-01-01T00:00:00.000Z",
    _updatedAt: "2026-01-01T00:00:00.000Z",
    _rev: "1",
    id: "product.1",
    name: "Test Product",
    slug: "test-product",
    shortDescription: "Short description",
    price: 19.99,
    images: [],
    featured: false,
    status: "active",
    variants: [],
    ...overrides,
  };
}

describe("ProductCard", () => {
  it("renders a stable placeholder when product images are missing", () => {
    render(<ProductCard product={buildProduct({ images: [] })} />);

    expect(screen.getByText("Kein Bild verfugbar")).toBeInTheDocument();
  });

  it("does not mark active products without variants as sold out", () => {
    render(<ProductCard product={buildProduct({ status: "active", variants: [] })} />);

    expect(screen.queryByText("Ausverkauft")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "In den Warenkorb" })).toBeInTheDocument();
  });

  it("shows sold out overlay and hides add-to-cart for soldout status", () => {
    render(<ProductCard product={buildProduct({ status: "soldout" })} />);

    expect(screen.getByText("Ausverkauft")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "In den Warenkorb" })).not.toBeInTheDocument();
  });
});
