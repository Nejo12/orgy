import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HomeSectionNav, { HOME_SECTION_NAV_ITEMS } from "./HomeSectionNav";

class MockIntersectionObserver {
  observe = vi.fn();
  disconnect = vi.fn();
  unobserve = vi.fn();
}

describe("HomeSectionNav", () => {
  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders the homepage section anchors", () => {
    render(<HomeSectionNav />);

    HOME_SECTION_NAV_ITEMS.forEach((item) => {
      expect(screen.getByRole("link", { name: item.label })).toHaveAttribute("href", `#${item.id}`);
    });
  });
});
