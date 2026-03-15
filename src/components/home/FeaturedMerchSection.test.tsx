import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import FeaturedMerchSection from "./FeaturedMerchSection";
import { featuredMerch } from "@/data/featuredMerch";

vi.mock("next/link", () => ({
  default: ({ children, href }: { children: ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe("FeaturedMerchSection", () => {
  it("renders the section heading and demo featured products", () => {
    render(<FeaturedMerchSection merch={featuredMerch} />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Curated Drop Selection",
      })
    ).toBeInTheDocument();
    expect(screen.getByText("Neon Nachte Hoodie")).toBeInTheDocument();
    expect(screen.getByText("Gasometer Tee")).toBeInTheDocument();
    expect(screen.getByText("Midnight Cap")).toBeInTheDocument();
    expect(screen.getByAltText(/Neon Nachte Hoodie merch card/i)).toHaveAttribute(
      "src",
      "/artist-assets/merch/neon-nachte-hoodie.jpg"
    );
  });

  it("renders merch actions and the section-level shop link", () => {
    render(<FeaturedMerchSection merch={featuredMerch} />);

    expect(screen.getByRole("link", { name: "Shop All Merch" })).toHaveAttribute(
      "href",
      "/produkte"
    );
    expect(screen.getByRole("link", { name: "Shop Now" })).toHaveAttribute("href", "/produkte");
    expect(screen.getAllByRole("link", { name: "View Product" })).toHaveLength(2);
  });
});
