import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import UpcomingShowsSection from "./UpcomingShowsSection";
import { upcomingShows } from "@/data/upcomingShows";

vi.mock("next/link", () => ({
  default: ({ children, href }: { children: ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe("UpcomingShowsSection", () => {
  it("renders the heading and all demo shows", () => {
    render(<UpcomingShowsSection shows={upcomingShows} />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Upcoming Shows",
      })
    ).toBeInTheDocument();
    expect(screen.getByText("Gasometer")).toBeInTheDocument();
    expect(screen.getByText("Posthof")).toBeInTheDocument();
    expect(screen.getByText("Orpheum Extra")).toBeInTheDocument();
  });

  it("renders ticket links and status badges from structured demo data", () => {
    render(<UpcomingShowsSection shows={upcomingShows} />);

    expect(screen.getByRole("link", { name: "Tickets" })).toHaveAttribute("href", "#tickets-wien");
    expect(screen.getByRole("link", { name: "Fast ausverkauft" })).toHaveAttribute(
      "href",
      "#tickets-linz"
    );
    expect(screen.getByText("Sold out")).toBeInTheDocument();
  });
});
