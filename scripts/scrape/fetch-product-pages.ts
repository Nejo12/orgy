import { createLogger } from "./shared/logger";
import { ensureDataDirectories } from "./shared/normalize";

const logger = createLogger("scrape:fetch-product-pages");

async function main(): Promise<void> {
  await ensureDataDirectories();

  logger.info("Scraper foundation ready", {
    stage: "fetch-product-pages",
    implemented: false,
    note: "Commit A scaffold only. Commit B will add real product page scraping.",
  });
}

main().catch((error) => {
  logger.error("Unhandled failure", {
    error: error instanceof Error ? error.message : String(error),
  });
  process.exitCode = 1;
});
