import { describe, expect, it } from "vitest";
import { productQuery } from "./queries";

describe("productQuery compatibility", () => {
  it("includes imported-data fallbacks for name, image and description", () => {
    expect(productQuery).toContain('"name": coalesce(name, title)');
    expect(productQuery).toContain('"url": coalesce(asset->url, sourceUrl)');
    expect(productQuery).toContain(
      '"description": coalesce(pt::text(description), shortDescription, "")'
    );
  });

  it("coalesces status to active", () => {
    expect(productQuery).toContain('"status": coalesce(status, "active")');
  });
});
