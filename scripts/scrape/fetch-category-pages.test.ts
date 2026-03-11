import { describe, expect, it } from "vitest";
import { extractCategoryPageData } from "./fetch-category-pages";

describe("extractCategoryPageData", () => {
  it("extracts category label and deduplicates product links", () => {
    const html = `
      <html>
        <body>
          <h1>Bekleidung</h1>
          <a href="/produkt/t-shirt/">T-Shirt</a>
          <a href="/produkt/t-shirt/?ref=listing">T-Shirt duplicate</a>
          <a href="/produkt/hoodie/">Hoodie</a>
          <a href="/produkt-kategorie/bekleidung/page/2/">Page 2</a>
          <a href="/warenkorb/">Warenkorb</a>
          <a href="https://example.com/produkt/outside">Outside domain</a>
        </body>
      </html>
    `;

    const extracted = extractCategoryPageData(
      html,
      "https://streetshop.at/produkt-kategorie/bekleidung",
      "https://streetshop.at"
    );

    expect(extracted.label).toBe("Bekleidung");
    expect(extracted.productLinks).toEqual([
      "https://streetshop.at/produkt/hoodie",
      "https://streetshop.at/produkt/t-shirt",
    ]);
    expect(extracted.paginationLinks).toEqual([
      "https://streetshop.at/produkt-kategorie/bekleidung/page/2",
    ]);
  });

  it("keeps query-based pagination links distinct while skipping current page", () => {
    const html = `
      <html>
        <body>
          <a href="/produkt-kategorie/caps/?page=1">Current page</a>
          <a href="/produkt-kategorie/caps/?page=2">Page 2</a>
          <a href="/produkt-kategorie/caps/?page=3#top">Page 3</a>
        </body>
      </html>
    `;

    const extracted = extractCategoryPageData(
      html,
      "https://streetshop.at/produkt-kategorie/caps?page=1",
      "https://streetshop.at"
    );

    expect(extracted.productLinks).toEqual([]);
    expect(extracted.paginationLinks).toEqual([
      "https://streetshop.at/produkt-kategorie/caps?page=2",
      "https://streetshop.at/produkt-kategorie/caps?page=3",
    ]);
  });
});
