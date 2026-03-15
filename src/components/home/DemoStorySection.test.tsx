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
        name: /More than merch\. A living platform for releases, shows, and culture\./i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/artist world/i)).toBeInTheDocument();
    expect(screen.getByText(/Why This Demo Lands/i)).toBeInTheDocument();
  });
});
