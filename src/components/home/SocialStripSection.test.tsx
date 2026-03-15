import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import SocialStripSection from "./SocialStripSection";
import { socialFeed } from "@/data/socialFeed";

vi.mock("next/link", () => ({
  default: ({ children, href }: { children: ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe("SocialStripSection", () => {
  it("renders the section heading and social cards from demo data", () => {
    render(<SocialStripSection feed={socialFeed} />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Instagram / Social Strip",
      })
    ).toBeInTheDocument();
    expect(screen.getByText("Vienna soundcheck")).toBeInTheDocument();
    expect(screen.getByText("Gasometer crowd clip")).toBeInTheDocument();
    expect(screen.getByText("Neon Nachte in rotation")).toBeInTheDocument();
    expect(screen.getByAltText(/Vienna soundcheck social card/i)).toHaveAttribute(
      "src",
      "/artist-assets/social/ig-backstage-reel.jpg"
    );
  });

  it("renders the configured social CTAs", () => {
    render(<SocialStripSection feed={socialFeed} />);

    expect(screen.getByRole("link", { name: "Follow on Instagram" })).toHaveAttribute(
      "href",
      "#instagram-artist"
    );
    expect(screen.getByRole("link", { name: "Watch on YouTube" })).toHaveAttribute(
      "href",
      "#youtube-artist"
    );
    expect(screen.getByRole("link", { name: "Listen on Spotify" })).toHaveAttribute(
      "href",
      "#spotify-artist"
    );
  });
});
