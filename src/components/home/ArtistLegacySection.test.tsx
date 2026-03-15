import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ArtistLegacySection from "./ArtistLegacySection";
import { artistLegacy } from "@/data/artistLegacy";

describe("ArtistLegacySection", () => {
  it("renders the section heading and positioning copy", () => {
    render(<ArtistLegacySection legacy={artistLegacy} />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "A Voice Built From Shock, Street Pressure, And Cultural Memory",
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/The platform should carry that weight/i)).toBeInTheDocument();
  });

  it("renders supporting highlights and the milestone block", () => {
    render(<ArtistLegacySection legacy={artistLegacy} />);

    expect(screen.getByText("20+")).toBeInTheDocument();
    expect(screen.getByText("Berlin Rap")).toBeInTheDocument();
    expect(screen.getByText("Cult Status")).toBeInTheDocument();
    expect(screen.getByText("From provocation to lasting iconography")).toBeInTheDocument();
  });
});
