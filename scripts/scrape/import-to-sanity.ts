import { createClient, type SanityClient } from "@sanity/client";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { createLogger, toErrorMetadata } from "./shared/logger";
import { ensureDataDirectories } from "./shared/normalize";
import {
  DATA_DIRECTORIES,
  SCRAPER_DEFAULTS,
  type TransformedSanityProduct,
} from "./shared/types";

const logger = createLogger("scrape:import-to-sanity");

const DEFAULT_INPUT_PATH = join(DATA_DIRECTORIES.transformed, "sanity-products.ndjson");
const DETERMINISTIC_PRODUCT_ID_PATTERN = /^product\.[a-f0-9]{24}$/;

export interface ImportCliOptions {
  inputPath: string;
  dryRun: boolean;
  limit?: number;
}

export interface ImportEnvConfig {
  projectId?: string;
  dataset?: string;
  apiVersion: string;
  token?: string;
}

export interface ImportSkipRecord {
  _id?: string;
  reason: string;
  lineNumber?: number;
}

export interface ImportFailureRecord {
  _id: string;
  reason: string;
}

export interface ImportRunSummary {
  sourcePath: string;
  dryRun: boolean;
  parsedLines: number;
  selected: number;
  imported: number;
  skipped: number;
  failed: number;
  skippedRecords: ImportSkipRecord[];
  failedRecords: ImportFailureRecord[];
}

interface NdjsonLineRecord {
  lineNumber: number;
  raw: string;
}

interface ParsedNdjsonLine {
  lineNumber: number;
  value: unknown;
}

export interface NdjsonParseResult {
  lines: ParsedNdjsonLine[];
  skipped: ImportSkipRecord[];
}

export interface SanityWriteClient {
  createOrReplace: (document: TransformedSanityProduct) => Promise<unknown>;
}

function parsePositiveInteger(rawValue: string | undefined): number | undefined {
  if (!rawValue) {
    return undefined;
  }

  const parsed = Number.parseInt(rawValue, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return undefined;
  }

  return parsed;
}

export function parseImportCliOptions(
  argv: string[] = process.argv.slice(2),
  env: NodeJS.ProcessEnv = process.env
): ImportCliOptions {
  let inputPath = env.SANITY_IMPORT_INPUT_PATH || DEFAULT_INPUT_PATH;
  let dryRun = env.SANITY_IMPORT_DRY_RUN === "1" || env.SANITY_IMPORT_DRY_RUN === "true";
  let limit = parsePositiveInteger(env.SANITY_IMPORT_LIMIT);

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--dry-run") {
      dryRun = true;
      continue;
    }

    if (arg === "--no-dry-run") {
      dryRun = false;
      continue;
    }

    if (arg.startsWith("--limit=")) {
      const rawValue = arg.slice("--limit=".length);
      const parsed = parsePositiveInteger(rawValue);
      if (parsed !== undefined) {
        limit = parsed;
      }
      continue;
    }

    if (arg === "--limit") {
      const next = argv[index + 1];
      const parsed = parsePositiveInteger(next);
      if (parsed !== undefined) {
        limit = parsed;
        index += 1;
      }
      continue;
    }

    if (arg.startsWith("--input=")) {
      const rawValue = arg.slice("--input=".length).trim();
      if (rawValue.length > 0) {
        inputPath = rawValue;
      }
      continue;
    }

    if (arg === "--input") {
      const next = argv[index + 1];
      if (next && next.trim().length > 0) {
        inputPath = next.trim();
        index += 1;
      }
    }
  }

  return {
    inputPath,
    dryRun,
    limit,
  };
}

export function resolveImportEnvConfig(env: NodeJS.ProcessEnv = process.env): ImportEnvConfig {
  return {
    projectId: env.SANITY_PROJECT_ID || env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: env.SANITY_DATASET || env.NEXT_PUBLIC_SANITY_DATASET || "production",
    apiVersion: env.SANITY_API_VERSION || "2024-03-10",
    token: env.SANITY_API_TOKEN,
  };
}

function splitNdjsonLines(content: string): NdjsonLineRecord[] {
  const rows = content.split(/\r?\n/g);
  const records: NdjsonLineRecord[] = [];

  for (let index = 0; index < rows.length; index += 1) {
    const raw = rows[index].trim();
    if (raw.length === 0) {
      continue;
    }

    records.push({
      lineNumber: index + 1,
      raw,
    });
  }

  return records;
}

export function parseNdjson(content: string): NdjsonParseResult {
  const lineRecords = splitNdjsonLines(content);
  const parsedLines: ParsedNdjsonLine[] = [];
  const skipped: ImportSkipRecord[] = [];

  for (const lineRecord of lineRecords) {
    try {
      const value = JSON.parse(lineRecord.raw) as unknown;
      parsedLines.push({
        lineNumber: lineRecord.lineNumber,
        value,
      });
    } catch {
      skipped.push({
        reason: "invalid_json_line",
        lineNumber: lineRecord.lineNumber,
      });
    }
  }

  return {
    lines: parsedLines,
    skipped,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isTransformedSanityProduct(value: unknown): value is TransformedSanityProduct {
  if (!isRecord(value)) {
    return false;
  }

  return (
    value._type === "product" &&
    typeof value._id === "string" &&
    isRecord(value.slug) &&
    value.slug._type === "slug" &&
    typeof value.slug.current === "string" &&
    typeof value.title === "string"
  );
}

export function selectImportDocuments(
  lines: ParsedNdjsonLine[],
  limit?: number
): { selected: TransformedSanityProduct[]; skipped: ImportSkipRecord[] } {
  const selected: TransformedSanityProduct[] = [];
  const skipped: ImportSkipRecord[] = [];
  const seenIds = new Set<string>();

  for (const entry of lines) {
    if (!isTransformedSanityProduct(entry.value)) {
      skipped.push({
        reason: "invalid_document_shape",
        lineNumber: entry.lineNumber,
      });
      continue;
    }

    if (!DETERMINISTIC_PRODUCT_ID_PATTERN.test(entry.value._id)) {
      skipped.push({
        _id: entry.value._id,
        reason: "non_deterministic_id",
        lineNumber: entry.lineNumber,
      });
      continue;
    }

    if (seenIds.has(entry.value._id)) {
      skipped.push({
        _id: entry.value._id,
        reason: "duplicate_id",
        lineNumber: entry.lineNumber,
      });
      continue;
    }

    seenIds.add(entry.value._id);
    selected.push(entry.value);
  }

  if (limit !== undefined && selected.length > limit) {
    const allowed = selected.slice(0, limit);
    const overflow = selected.slice(limit);

    for (const item of overflow) {
      skipped.push({
        _id: item._id,
        reason: "limit_exceeded",
      });
    }

    return {
      selected: allowed,
      skipped,
    };
  }

  return {
    selected,
    skipped,
  };
}

function createSanityWriteClient(config: ImportEnvConfig): SanityWriteClient {
  if (!config.projectId) {
    throw new Error("Missing SANITY_PROJECT_ID (or NEXT_PUBLIC_SANITY_PROJECT_ID)");
  }

  if (!config.dataset) {
    throw new Error("Missing SANITY_DATASET (or NEXT_PUBLIC_SANITY_DATASET)");
  }

  if (!config.token) {
    throw new Error("Missing SANITY_API_TOKEN for write operations");
  }

  const client: SanityClient = createClient({
    projectId: config.projectId,
    dataset: config.dataset,
    apiVersion: config.apiVersion,
    token: config.token,
    useCdn: false,
  });

  return {
    createOrReplace: (document) => client.createOrReplace(document),
  };
}

export async function importDocuments(
  documents: TransformedSanityProduct[],
  options: { dryRun: boolean; writer?: SanityWriteClient }
): Promise<{
  imported: number;
  failed: number;
  skipped: number;
  skippedRecords: ImportSkipRecord[];
  failedRecords: ImportFailureRecord[];
}> {
  let imported = 0;
  let failed = 0;
  let skipped = 0;
  const skippedRecords: ImportSkipRecord[] = [];
  const failedRecords: ImportFailureRecord[] = [];

  for (const document of documents) {
    if (options.dryRun) {
      skipped += 1;
      skippedRecords.push({
        _id: document._id,
        reason: "dry_run",
      });
      continue;
    }

    if (!options.writer) {
      throw new Error("Missing Sanity writer client for non-dry-run import");
    }

    try {
      await options.writer.createOrReplace(document);
      imported += 1;
    } catch (error) {
      failed += 1;
      failedRecords.push({
        _id: document._id,
        reason: error instanceof Error ? error.message : String(error),
      });
    }
  }

  return {
    imported,
    failed,
    skipped,
    skippedRecords,
    failedRecords,
  };
}

export async function run(
  argv: string[] = process.argv.slice(2),
  env: NodeJS.ProcessEnv = process.env
): Promise<ImportRunSummary> {
  await ensureDataDirectories();

  const cliOptions = parseImportCliOptions(argv, env);
  const envConfig = resolveImportEnvConfig(env);

  logger.info("starting import", {
    dryRun: cliOptions.dryRun,
    limit: cliOptions.limit,
    inputPath: cliOptions.inputPath,
  });

  let ndjsonContent: string;
  try {
    ndjsonContent = await readFile(cliOptions.inputPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      throw new Error(
        `Missing input file: ${cliOptions.inputPath}. Run transform-to-sanity.ts first.`
      );
    }
    throw error;
  }

  const parsed = parseNdjson(ndjsonContent);
  const selectedResult = selectImportDocuments(parsed.lines, cliOptions.limit);

  const writer =
    cliOptions.dryRun || selectedResult.selected.length === 0
      ? undefined
      : createSanityWriteClient(envConfig);

  const importResult = await importDocuments(selectedResult.selected, {
    dryRun: cliOptions.dryRun,
    writer,
  });

  const summary: ImportRunSummary = {
    sourcePath: cliOptions.inputPath,
    dryRun: cliOptions.dryRun,
    parsedLines: parsed.lines.length,
    selected: selectedResult.selected.length,
    imported: importResult.imported,
    skipped: parsed.skipped.length + selectedResult.skipped.length + importResult.skipped,
    failed: importResult.failed,
    skippedRecords: [...parsed.skipped, ...selectedResult.skipped, ...importResult.skippedRecords],
    failedRecords: importResult.failedRecords,
  };

  logger.info("import complete", {
    sourcePath: summary.sourcePath,
    dryRun: summary.dryRun,
    parsedLines: summary.parsedLines,
    selected: summary.selected,
    imported: summary.imported,
    skipped: summary.skipped,
    failed: summary.failed,
  });

  if (summary.skippedRecords.length > 0) {
    logger.warn("records skipped", {
      count: summary.skippedRecords.length,
      sample: summary.skippedRecords.slice(0, 10),
    });
  }

  if (summary.failedRecords.length > 0) {
    logger.error("records failed", {
      count: summary.failedRecords.length,
      sample: summary.failedRecords.slice(0, 10),
    });
  }

  return summary;
}

const isDirectExecution =
  process.argv[1] !== undefined && pathToFileURL(process.argv[1]).href === import.meta.url;

if (isDirectExecution) {
  run().catch((error) => {
    logger.error("Unhandled failure", {
      error: toErrorMetadata(error),
    });
    process.exitCode = 1;
  });
}
