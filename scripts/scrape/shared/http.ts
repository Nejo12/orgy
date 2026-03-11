import { setTimeout as sleep } from "node:timers/promises";
import { createLogger, toErrorMetadata } from "./logger";
import type { HttpRequestOptions, HttpResponse } from "./types";

const logger = createLogger("scrape:http");

async function request(url: string, options: HttpRequestOptions = {}): Promise<Response> {
  const retries = options.retries ?? 2;
  const retryDelayMs = options.retryDelayMs ?? 800;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? 15000);

    try {
      const response = await fetch(url, {
        method: "GET",
        signal: controller.signal,
        headers: {
          "user-agent": options.userAgent ?? "streetshop-migration-bot/1.0",
          accept: "text/html,application/json;q=0.9,*/*;q=0.8",
          ...options.headers,
        },
      });

      clearTimeout(timeout);

      if (!response.ok && attempt < retries) {
        logger.warn("request failed; retrying", {
          url,
          status: response.status,
          attempt,
        });
        await sleep(retryDelayMs);
        continue;
      }

      return response;
    } catch (error) {
      clearTimeout(timeout);

      if (attempt >= retries) {
        throw error;
      }

      logger.warn("request error; retrying", {
        url,
        attempt,
        error: toErrorMetadata(error),
      });
      await sleep(retryDelayMs);
    }
  }

  throw new Error(`Request failed for ${url}`);
}

export async function requestText(
  url: string,
  options: HttpRequestOptions = {}
): Promise<HttpResponse<string>> {
  const response = await request(url, options);
  const body = await response.text();

  return {
    url,
    status: response.status,
    ok: response.ok,
    body,
  };
}

export async function requestJson<T>(
  url: string,
  options: HttpRequestOptions = {}
): Promise<HttpResponse<T>> {
  const response = await request(url, {
    ...options,
    headers: {
      accept: "application/json",
      ...options.headers,
    },
  });

  const body = (await response.json()) as T;

  return {
    url,
    status: response.status,
    ok: response.ok,
    body,
  };
}
