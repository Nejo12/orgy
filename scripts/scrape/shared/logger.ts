import type { LogLevel } from "./types";

interface LogEntry {
  level: LogLevel;
  scope: string;
  message: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

const LOG_LEVEL_ORDER: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

function resolveMinLevel(): LogLevel {
  const envLevel = process.env.SCRAPER_LOG_LEVEL;
  if (envLevel === "debug" || envLevel === "info" || envLevel === "warn" || envLevel === "error") {
    return envLevel;
  }
  return "info";
}

function shouldLog(entryLevel: LogLevel, minLevel: LogLevel): boolean {
  return LOG_LEVEL_ORDER[entryLevel] >= LOG_LEVEL_ORDER[minLevel];
}

function writeLog(entry: LogEntry): void {
  const line = JSON.stringify(entry);
  if (entry.level === "error") {
    console.error(line);
    return;
  }
  console.log(line);
}

export interface Logger {
  debug: (message: string, metadata?: Record<string, unknown>) => void;
  info: (message: string, metadata?: Record<string, unknown>) => void;
  warn: (message: string, metadata?: Record<string, unknown>) => void;
  error: (message: string, metadata?: Record<string, unknown>) => void;
  child: (childScope: string) => Logger;
}

export function createLogger(scope: string, minLevel: LogLevel = resolveMinLevel()): Logger {
  const log = (level: LogLevel, message: string, metadata?: Record<string, unknown>) => {
    if (!shouldLog(level, minLevel)) {
      return;
    }

    writeLog({
      level,
      scope,
      message,
      timestamp: new Date().toISOString(),
      metadata,
    });
  };

  return {
    debug: (message, metadata) => log("debug", message, metadata),
    info: (message, metadata) => log("info", message, metadata),
    warn: (message, metadata) => log("warn", message, metadata),
    error: (message, metadata) => log("error", message, metadata),
    child: (childScope) => createLogger(`${scope}:${childScope}`, minLevel),
  };
}

export function toErrorMetadata(error: unknown): Record<string, unknown> {
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };
  }

  return {
    message: String(error),
  };
}
