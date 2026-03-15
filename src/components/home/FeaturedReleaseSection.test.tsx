import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import FeaturedReleaseSection from "./FeaturedReleaseSection";
import { featuredRelease } from "@/data/featuredRelease";

vi.mock("next/link", () => ({
  default: ({ children, href }: { children: ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe("FeaturedReleaseSection", () => {
  it("renders the release heading, title, and supporting copy", () => {
    render(<FeaturedReleaseSection release={featuredRelease} />);

    expect(screen.getByRole("heading", { level: 2, name: "Neon Nachte" })).toBeInTheDocument();
    expect(screen.getByText("Featured Release")).toBeInTheDocument();
    expect(screen.getByText(/dunklen Druck/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Eros release artwork/i)).toHaveAttribute(
      "src",
      "/artist-assets/releases/featured-release-eros.jpg"
    );
  });

  it("renders the configured release actions", () => {
    render(<FeaturedReleaseSection release={featuredRelease} />);

    expect(screen.getByRole("link", { name: "Listen Now" })).toHaveAttribute(
      "href",
      "#listen-neon-nachte"
    );
    expect(screen.getByRole("link", { name: "Watch Video" })).toHaveAttribute(
      "href",
      "#watch-neon-nachte"
    );
    expect(screen.getByRole("link", { name: "Stream on Spotify" })).toHaveAttribute(
      "href",
      "#spotify-neon-nachte"
    );
  });
});
