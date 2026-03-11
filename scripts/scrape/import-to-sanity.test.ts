import { describe, expect, it } from "vitest";
import {
  buildCategoryDocuments,
  importCategoryDocuments,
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
    name: "Alpha Shirt",
    slug: {
      _type: "slug",
      current: "alpha-shirt",
    },
    images: [],
    category: {
      _type: "reference",
      _ref: "category.bekleidung",
    },
    price: 39.9,
    compareAtPrice: 49.9,
    shortDescription: "Description",
    description: [
      {
        _key: "desc-block",
        _type: "block",
        style: "normal",
        markDefs: [],
        children: [
          {
            _key: "desc-span",
            _type: "span",
            marks: [],
            text: "Description",
          },
        ],
      },
    ],
    variants: [
      {
        _key: "variant-1",
        size: "M",
        stock: 0,
      },
    ],
    featured: false,
    status: "active",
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

  it("builds deterministic category docs and supports dry-run category import", async () => {
    const docs = [
      buildProduct(),
      buildProduct({
        _id: "product.bbbbbbbbbbbbbbbbbbbbbbbb",
        category: { _type: "reference", _ref: "category.music" },
      }),
      buildProduct({
        _id: "product.cccccccccccccccccccccccc",
        category: { _type: "reference", _ref: "category.music" },
      }),
    ];

    const categories = buildCategoryDocuments(docs);
    expect(categories).toEqual([
      {
        _id: "category.bekleidung",
        _type: "category",
        name: "Bekleidung",
        slug: { _type: "slug", current: "bekleidung" },
      },
      {
        _id: "category.music",
        _type: "category",
        name: "Music",
        slug: { _type: "slug", current: "music" },
      },
    ]);

    const result = await importCategoryDocuments(categories, { dryRun: true });
    expect(result).toEqual({
      imported: 0,
      failed: 0,
      skipped: 2,
      skippedRecords: [
        { _id: "category.bekleidung", reason: "dry_run" },
        { _id: "category.music", reason: "dry_run" },
      ],
      failedRecords: [],
    });
  });
});
