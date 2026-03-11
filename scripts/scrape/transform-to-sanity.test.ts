import { describe, expect, it } from "vitest";
import { transformRawProducts } from "./transform-to-sanity";
import type { RawProductsOutput } from "./shared/types";

describe("transformRawProducts", () => {
  it("maps raw scraped product records into deterministic Sanity import shape", () => {
    const input: RawProductsOutput = {
      sourceName: "streetshop.at",
      summary: {
        requested: 2,
        succeeded: 1,
        failed: 1,
      },
      products: [
        {
          sourceUrl: "https://streetshop.at/produkt/alpha-shirt/",
          categorySlugs: ["bekleidung"],
          status: "ok",
          fetchedAt: "2026-03-11T08:30:00.000Z",
          product: {
            title: "Alpha Shirt",
            slug: "alpha-shirt",
            priceText: "39,90 €",
            compareAtPriceText: "49,90 €",
            descriptionText: "Detailed description",
            categoryBreadcrumbs: ["Home", "Bekleidung", "Shirts"],
            brand: "KO Music",
            sku: "KO-ALPHA-001",
            availabilityText: "InStock",
            imageUrls: [
              "https://streetshop.at/wp-content/uploads/alpha-2.jpg",
              "https://streetshop.at/wp-content/uploads/alpha-1.jpg",
              "https://streetshop.at/wp-content/uploads/alpha-1.jpg",
            ],
            variants: [
              { label: "size", value: "M" },
              { label: "size", value: "M" },
            ],
          },
        },
        {
          sourceUrl: "https://streetshop.at/produkt/broken-item/",
          categorySlugs: ["musik"],
          status: "error",
          error: "HTTP 500",
        },
      ],
    };

    const result = transformRawProducts(input);

    expect(result.output.summary).toEqual({
      total: 2,
      transformed: 1,
      skipped: 1,
    });

    expect(result.output.skipped).toEqual([
      {
        sourceUrl: "https://streetshop.at/produkt/broken-item/",
        reason: "scrape_error:HTTP 500",
      },
    ]);

    const [product] = result.output.products;

    expect(product._id).toMatch(/^product\.[a-f0-9]{24}$/);
    expect(product._type).toBe("product");
    expect(product.title).toBe("Alpha Shirt");
    expect(product.slug.current).toBe("alpha-shirt");
    expect(product.price).toBe(39.9);
    expect(product.compareAtPrice).toBe(49.9);
    expect(product.currency).toBe("EUR");
    expect(product.description).toBe("Detailed description");
    expect(product.category).toBe("Bekleidung");
    expect(product.subcategory).toBe("Shirts");
    expect(product.manufacturer).toBe("KO Music");
    expect(product.sku).toBe("KO-ALPHA-001");
    expect(product.stockStatus).toBe("in_stock");
    expect(product.status).toBe("active");
    expect(product.sourceUrl).toBe("https://streetshop.at/produkt/alpha-shirt/");
    expect(product.importSource).toBe("streetshop.at");
    expect(product.scrapedAt).toBe("2026-03-11T08:30:00.000Z");
    expect(product.importedAt).toBeNull();
    expect(product.images).toHaveLength(2);
    expect(product.variants).toHaveLength(1);

    const ndjsonLines = result.ndjson.trim().split("\n");
    expect(ndjsonLines).toHaveLength(1);
    expect(JSON.parse(ndjsonLines[0])._id).toBe(product._id);
  });

  it("defaults to active status unless availability clearly indicates unavailable", () => {
    const input: RawProductsOutput = {
      sourceName: "streetshop.at",
      summary: {
        requested: 1,
        succeeded: 1,
        failed: 0,
      },
      products: [
        {
          sourceUrl: "https://streetshop.at/produkt/out-stock-item/",
          categorySlugs: ["caps"],
          status: "ok",
          product: {
            priceText: "39.90 EUR",
            availabilityText: "Nicht vorrätig",
          },
        },
      ],
    };

    const result = transformRawProducts(input, "streetshop.at");
    const [product] = result.output.products;

    expect(product.slug.current).toBe("out-stock-item");
    expect(product.category).toBe("Caps");
    expect(product.subcategory).toBeNull();
    expect(product.stockStatus).toBe("out_of_stock");
    expect(product.status).toBe("soldout");
    expect(product.price).toBe(39.9);
    expect(product.compareAtPrice).toBeNull();
    expect(product.importSource).toBe("streetshop.at");
  });
});
