import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import HomeHeroSection from "./HomeHeroSection";
import { homeHero } from "@/data/homeHero";

vi.mock("next/link", () => ({
  default: ({ children, href }: { children: ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe("HomeHeroSection", () => {
  it("renders the artist-first headline and supporting copy", () => {
    render(<HomeHeroSection hero={homeHero} />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /KING ORGASMUS WORLD BUILT FOR RELEASES, SHOWS, AND DROPS/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/sharper front page/i)).toBeInTheDocument();
  });

  it("renders the primary and secondary hero actions", () => {
    render(<HomeHeroSection hero={homeHero} />);

    expect(screen.getByRole("link", { name: "Shop the Drop" })).toHaveAttribute(
      "href",
      "/produkte"
    );
    expect(screen.getByRole("link", { name: "Upcoming Shows" })).toHaveAttribute(
      "href",
      "#upcoming-shows-heading"
    );
  });
});
