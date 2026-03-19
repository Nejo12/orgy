import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductFilters from "./ProductFilters";

const pushMock = vi.fn();
const searchParamsMock = new URLSearchParams();

vi.mock("next/navigation", () => ({
  useRouter() {
    return {
      push: pushMock,
      replace: vi.fn(),
      prefetch: vi.fn(),
      back: vi.fn(),
      pathname: "/produkte",
      query: {},
      asPath: "/produkte",
    };
  },
  useSearchParams() {
    return searchParamsMock;
  },
  usePathname() {
    return "/produkte";
  },
}));

describe("ProductFilters URL sync", () => {
  it("pushes URL query params when selecting a size", async () => {
    render(<ProductFilters />);

    // Let the initial URL->state effect settle.
    await new Promise((resolve) => setTimeout(resolve, 0));

    const sizeButton = screen.getByRole("button", { name: "M" });
    await userEvent.click(sizeButton);

    expect(pushMock).toHaveBeenCalled();
    const calledWith = pushMock.mock.calls[pushMock.mock.calls.length - 1][0] as string;
    expect(calledWith).toBe("/produkte?sizes=M");
  });

  it("clears filter params when resetting", async () => {
    render(<ProductFilters />);

    await new Promise((resolve) => setTimeout(resolve, 0));

    const sizeButton = screen.getByRole("button", { name: "S" });
    await userEvent.click(sizeButton);

    const resetButton = await screen.findByRole("button", { name: /Zurücksetzen/i });
    await userEvent.click(resetButton);

    const calledWith = pushMock.mock.calls[pushMock.mock.calls.length - 1][0] as string;
    expect(calledWith).toBe("/produkte");
  });
});
