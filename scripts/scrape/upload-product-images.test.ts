import { describe, expect, it } from "vitest";
import {
  collectUploadCandidates,
  deterministicProductId,
  extractImageUrlsFromHtml,
  mergeProductImages,
} from "./upload-product-images";
import type { RawProductsOutput, TransformedSanityProductsOutput } from "./shared/types";

describe("upload-product-images helpers", () => {
  it("builds deterministic product IDs from source URLs", () => {
    const id = deterministicProductId("https://streetshop.at/fler-flizzy");
    expect(id).toMatch(/^product\.[a-f0-9]{24}$/);
  });

  it("extracts image URLs from OG tags, JSON-LD, and image tags", () => {
    const html = `
      <html>
        <head>
          <meta property="og:image" content="https://streetshop.at/media/og-cover.jpg" />
          <script type="application/ld+json">
            {"@type":"Product","image":["/media/json-1.jpg","https://streetshop.at/media/json-2.jpg"]}
          </script>
        </head>
        <body>
          <img src="/media/img-1.jpg" />
          <img src="https://streetshop.at/media/img-1.jpg" />
        </body>
      </html>
    `;

    const urls = extractImageUrlsFromHtml(html, "https://streetshop.at/produkt/fler-flizzy");
    expect(urls).toEqual([
      "https://streetshop.at/media/og-cover.jpg",
      "https://streetshop.at/media/json-1.jpg",
      "https://streetshop.at/media/json-2.jpg",
      "https://streetshop.at/media/img-1.jpg",
    ]);
  });

  it("collects upload candidates from successful raw records", () => {
    const input: RawProductsOutput = {
      sourceName: "streetshop.at",
      summary: {
        requested: 2,
        succeeded: 1,
        failed: 1,
      },
      products: [
        {
          sourceUrl: "https://streetshop.at/fler-flizzy",
          categorySlugs: ["musik"],
          status: "ok",
          product: {
            title: "Fler - Flizzy",
            images: [
              "https://streetshop.at/media/flizzy-1.jpg",
              "https://streetshop.at/media/flizzy-1.jpg",
            ],
          },
        },
        {
          sourceUrl: "https://streetshop.at/missing",
          categorySlugs: ["musik"],
          status: "error",
          error: "404",
        },
      ],
    };

    const candidates = collectUploadCandidates(input);
    expect(candidates).toHaveLength(1);
    expect(candidates[0]).toEqual({
      productId: deterministicProductId("https://streetshop.at/fler-flizzy"),
      sourceUrl: "https://streetshop.at/fler-flizzy",
      title: "Fler - Flizzy",
      imageUrls: ["https://streetshop.at/media/flizzy-1.jpg"],
    });
  });

  it("collects upload candidates from transformed output imageCandidates", () => {
    const transformed: TransformedSanityProductsOutput = {
      importSource: "streetshop.at",
      products: [],
      imageCandidates: [
        {
          productId: "product.1234567890abcdef123456",
          sourceUrl: "https://streetshop.at/fler-flizzy",
          imageUrls: [
            "https://streetshop.at/media/flizzy-2.jpg",
            "https://streetshop.at/media/flizzy-1.jpg",
            "https://streetshop.at/media/flizzy-1.jpg",
          ],
        },
      ],
      summary: {
        total: 1,
        transformed: 1,
        skipped: 0,
      },
      skipped: [],
    };

    const candidates = collectUploadCandidates(transformed);
    expect(candidates).toEqual([
      {
        productId: "product.1234567890abcdef123456",
        sourceUrl: "https://streetshop.at/fler-flizzy",
        title: "https://streetshop.at/fler-flizzy",
        imageUrls: [
          "https://streetshop.at/media/flizzy-2.jpg",
          "https://streetshop.at/media/flizzy-1.jpg",
        ],
      },
    ]);
  });

  it("merges existing and new asset refs without duplicates", () => {
    const merged = mergeProductImages(
      [
        {
          _key: "existing-1",
          _type: "image",
          alt: "Existing",
          assetRef: "image-existing-asset-100x100-jpg",
        },
      ],
      [
        "image-existing-asset-100x100-jpg",
        "image-new-asset-200x200-jpg",
      ],
      "Fler - Flizzy",
      8
    );

    expect(merged).toEqual([
      {
        _key: "existing-1",
        _type: "image",
        alt: "Existing",
        asset: {
          _type: "reference",
          _ref: "image-existing-asset-100x100-jpg",
        },
      },
      {
        _key: expect.any(String),
        _type: "image",
        alt: "Fler - Flizzy",
        asset: {
          _type: "reference",
          _ref: "image-new-asset-200x200-jpg",
        },
      },
    ]);
  });
});
