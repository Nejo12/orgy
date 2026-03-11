import { describe, expect, it } from "vitest";
import {
  importDocuments,
  parseImportCliOptions,
  parseNdjson,
  selectImportDocuments,
} from "./import-to-sanity";
import type { TransformedSanityProduct } from "./shared/types";

function buildProduct(overrides: Partial<TransformedSanityProduct> = {}): TransformedSanityProduct {
  return {
    _id: "product.0123456789abcdef01234567",
    _type: "product",
    title: "Alpha Shirt",
    slug: {
      _type: "slug",
      current: "alpha-shirt",
    },
    price: 39.9,
    compareAtPrice: 49.9,
    currency: "EUR",
    description: "Description",
    category: "Bekleidung",
    subcategory: "Shirts",
    manufacturer: "KO",
    sku: "SKU-123",
    stockStatus: "in_stock",
    status: "active",
    sourceUrl: "https://streetshop.at/produkt/alpha-shirt/",
    importSource: "streetshop.at",
    scrapedAt: null,
    importedAt: null,
    images: [],
    variants: [],
    ...overrides,
  };
}

describe("import-to-sanity helpers", () => {
  it("parses CLI options from args and env", () => {
    const options = parseImportCliOptions(
      ["--dry-run", "--limit", "5", "--input=data/transformed/a.ndjson"],
      {
        SANITY_IMPORT_DRY_RUN: "false",
        SANITY_IMPORT_LIMIT: "9",
      } as unknown as NodeJS.ProcessEnv
    );

    expect(options).toEqual({
      inputPath: "data/transformed/a.ndjson",
      dryRun: true,
      limit: 5,
    });
  });

  it("parses NDJSON lines and selects valid deterministic docs with limit", () => {
    const valid = JSON.stringify(buildProduct());
    const duplicate = JSON.stringify(buildProduct());
    const invalidId = JSON.stringify(
      buildProduct({
        _id: "random-id",
      })
    );

    const parsed = parseNdjson(`${valid}\n{not-json}\n${duplicate}\n${invalidId}\n`);

    const selected = selectImportDocuments(parsed.lines, 1);

    expect(parsed.skipped).toEqual([
      {
        reason: "invalid_json_line",
        lineNumber: 2,
      },
    ]);

    expect(selected.selected).toHaveLength(1);
    expect(selected.skipped).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ reason: "duplicate_id" }),
        expect.objectContaining({ reason: "non_deterministic_id" }),
      ])
    );
  });

  it("supports dry-run and non-dry-run imports with failure accounting", async () => {
    const docs = [
      buildProduct(),
      buildProduct({
        _id: "product.aaaaaaaaaaaaaaaaaaaaaaaa",
      }),
    ];

    const dryRunResult = await importDocuments(docs, {
      dryRun: true,
    });

    expect(dryRunResult).toEqual({
      imported: 0,
      failed: 0,
      skipped: 2,
      skippedRecords: [
        {
          _id: "product.0123456789abcdef01234567",
          reason: "dry_run",
        },
        {
          _id: "product.aaaaaaaaaaaaaaaaaaaaaaaa",
          reason: "dry_run",
        },
      ],
      failedRecords: [],
    });

    let callCount = 0;
    const writeResult = await importDocuments(docs, {
      dryRun: false,
      writer: {
        createOrReplace: async (document) => {
          callCount += 1;
          if (document._id.endsWith("aaaaaaaaaaaaaaaaaaaaaaaa")) {
            throw new Error("boom");
          }
          return { _id: document._id };
        },
      },
    });

    expect(callCount).toBe(2);
    expect(writeResult.imported).toBe(1);
    expect(writeResult.failed).toBe(1);
    expect(writeResult.skipped).toBe(0);
    expect(writeResult.skippedRecords).toEqual([]);
    expect(writeResult.failedRecords).toEqual([
      {
        _id: "product.aaaaaaaaaaaaaaaaaaaaaaaa",
        reason: "boom",
      },
    ]);
  });
});
