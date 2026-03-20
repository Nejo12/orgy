import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomeDemoFooter from "./HomeDemoFooter";
import { homepageFooter } from "@/data/homepageFooter";

describe("HomeDemoFooter", () => {
  it("renders the artist name, brand line, social links, and copyright line", () => {
    render(<HomeDemoFooter footer={homepageFooter} />);

    expect(screen.getByText("King Orgasmus")).toBeInTheDocument();
    expect(
      screen.getByText(
        /Music, merch, releases, and presence built into one premium artist platform\./i
      )
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Instagram" })).toHaveAttribute(
      "href",
      "#instagram-artist"
    );
    expect(screen.getByRole("link", { name: "Spotify" })).toHaveAttribute(
      "href",
      "#spotify-artist"
    );
    expect(screen.getByRole("link", { name: "YouTube" })).toHaveAttribute(
      "href",
      "#youtube-artist"
    );
    expect(
      screen.getByText(
        /Music, merch, releases, and presence built into one premium artist platform./i
      )
    ).toBeInTheDocument();
  });
});
