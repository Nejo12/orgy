# Product Migration Runbook

## 1. Overview
This runbook describes the one-time migration pipeline for importing products from `streetshop.at` into Sanity.
It assumes `tsx` is available in the environment because pipeline scripts execute TypeScript files directly.

Pipeline stages:
1. Scrape category/listing pages and collect product links.
2. Scrape product detail pages and store raw product payloads.
3. Transform raw payloads into Sanity import documents.
4. Run a dry import to validate the final dataset.
5. Execute the real Sanity import.

## 2. Folder Structure
- `scripts/scrape/`
- `scripts/scrape/fetch-category-pages.ts`
- `scripts/scrape/fetch-product-pages.ts`
- `scripts/scrape/transform-to-sanity.ts`
- `scripts/scrape/import-to-sanity.ts`
- `data/raw/categories.json`
- `data/raw/product-links.json`
- `data/raw/products.json`
- `data/transformed/sanity-products.preview.json`
- `data/transformed/sanity-products.ndjson`

Raw outputs are written to `data/raw/`.
Transformed import-ready outputs are written to `data/transformed/`.

## 3. Required Environment Variables
For scraping and transform:
- `SCRAPER_BASE_URL` (optional, defaults to `https://streetshop.at`)
- `SCRAPER_LOG_LEVEL` (optional: `debug`, `info`, `warn`, `error`)

For Sanity import:
- `SANITY_PROJECT_ID` (required for real import)
- `SANITY_DATASET` (optional, defaults to `production`)
- `SANITY_API_VERSION` (optional, defaults to `2024-03-10`)
- `SANITY_API_TOKEN` (required for real import)

Optional import controls:
- `SANITY_IMPORT_INPUT_PATH` (defaults to `data/transformed/sanity-products.ndjson`)
- `SANITY_IMPORT_DRY_RUN` (`true`/`1` to force dry run)
- `SANITY_IMPORT_LIMIT` (positive integer limit)

## 4. Step-by-Step Execution Guide
Run stages in this exact order:

1. `npm run scrape:categories`
2. `npm run scrape:products`
3. `npm run transform:sanity`
4. `npm run import:sanity:dry`
5. `npm run import:sanity`

Expected artifacts by stage:
- After `scrape:categories`: `data/raw/categories.json`, `data/raw/product-links.json`
- After `scrape:products`: `data/raw/products.json`
- After `transform:sanity`: `data/transformed/sanity-products.preview.json`, `data/transformed/sanity-products.ndjson`

## 5. Dry-Run Procedure
Dry-run validates the import set without writing to Sanity.

Command:
- `npm run import:sanity:dry`

Optional limited dry-run:
- `npm run import:sanity:dry -- --limit=20`

Review dry-run logs for:
- selected records count
- skipped records and reasons
- malformed records or invalid IDs

## 6. Import Safety Notes
- Import script is idempotent and uses deterministic product IDs with upsert (`createOrReplace`).
- Keep the transformed NDJSON file unchanged between dry-run and live import for predictable results.
- If possible, run against a non-production dataset first.
- Use `--limit` for small validation batches before full import.
- Do not run scraping and live import concurrently.

## 7. Cleanup Steps After Migration
- Archive migration outputs for traceability: `data/raw/*.json`, `data/transformed/*`
- Record migration timestamp and git commit hash in your deployment notes.
- Revoke or rotate elevated Sanity API tokens if they were created for this migration.
- Keep scripts in repository for repeatability, but treat migration execution as one-time unless explicitly re-run.

## 8. Known Limitations
- Scraped fields are best-effort and depend on source page structure.
- Variants, availability, and manufacturer fields may be missing or partial.
- Image entries are temporary URL references and are not uploaded assets in this phase.
- Category mapping is heuristic and may need manual review in Sanity after import.
- Some products can be skipped due to invalid NDJSON lines, invalid document shape, duplicate IDs, or explicit import limits.
