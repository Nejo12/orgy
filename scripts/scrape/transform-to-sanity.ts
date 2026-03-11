import { createLogger } from "./shared/logger";
import { ensureDataDirectories } from "./shared/normalize";

const logger = createLogger("scrape:transform-to-sanity");

async function main(): Promise<void> {
  await ensureDataDirectories();

  logger.info("Scraper foundation ready", {
    stage: "transform",
    implemented: false,
    note: "Commit A scaffold only. Commit C will add transformation logic.",
  });
}

main().catch((error) => {
  logger.error("Unhandled failure", {
    error: error instanceof Error ? error.message : String(error),
  });
  process.exitCode = 1;
});
