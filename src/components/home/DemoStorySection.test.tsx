import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import DemoStorySection from "./DemoStorySection";
import { demoStory } from "@/data/demoStory";

describe("DemoStorySection", () => {
  it("renders the platform headline and framing copy", () => {
    render(<DemoStorySection story={demoStory} />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Not just merch\. A sharper home for releases, live moments, and culture\./i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/artist platform/i)).toBeInTheDocument();
    expect(screen.getByText("Live Dates")).toBeInTheDocument();
    expect(screen.getByText(/Why This Demo Lands/i)).toBeInTheDocument();
  });
});
