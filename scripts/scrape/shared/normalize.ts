import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { DATA_DIRECTORIES } from "./types";

export function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function slugify(value: string): string {
  return normalizeWhitespace(value)
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function parseEuroPrice(value: string | undefined): number | undefined {
  if (!value) {
    return undefined;
  }

  const normalized = value
    .replace(/[^\d,.-]/g, "")
    .replace(/\./g, "")
    .replace(/,/g, ".");
  const parsed = Number.parseFloat(normalized);

  return Number.isFinite(parsed) ? parsed : undefined;
}

export function toAbsoluteUrl(baseUrl: string, pathOrUrl: string): string {
  try {
    return new URL(pathOrUrl, baseUrl).toString();
  } catch {
    return pathOrUrl;
  }
}

export function canonicalizeUrl(urlValue: string): string {
  try {
    const parsed = new URL(urlValue);
    parsed.hash = "";
    parsed.search = "";
    parsed.pathname = parsed.pathname.replace(/\/+$/, "") || "/";
    return parsed.toString();
  } catch {
    return urlValue.trim();
  }
}

export function sanitizeFileName(value: string): string {
  return value.replace(/[^a-zA-Z0-9._-]/g, "_");
}

export async function ensureDataDirectories(rootDir: string = process.cwd()): Promise<void> {
  await mkdir(join(rootDir, DATA_DIRECTORIES.raw), { recursive: true });
  await mkdir(join(rootDir, DATA_DIRECTORIES.transformed), { recursive: true });
}

function sortKeysRecursively(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((entry) => sortKeysRecursively(entry));
  }

  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>).sort(([a], [b]) =>
      a.localeCompare(b)
    );

    return Object.fromEntries(entries.map(([key, nested]) => [key, sortKeysRecursively(nested)]));
  }

  return value;
}

export function stableStringify(value: unknown, indent: number = 2): string {
  return JSON.stringify(sortKeysRecursively(value), null, indent);
}

export function sortedUnique(values: string[]): string[] {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));
}
