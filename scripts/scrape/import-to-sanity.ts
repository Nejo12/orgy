import { createLogger } from "./shared/logger";
import { ensureDataDirectories } from "./shared/normalize";

const logger = createLogger("scrape:import-to-sanity");

async function main(): Promise<void> {
  await ensureDataDirectories();

  logger.info("Scraper foundation ready", {
    stage: "import",
    implemented: false,
    note: "Commit A scaffold only. Commit D will add Sanity import logic.",
  });
}

main().catch((error) => {
  logger.error("Unhandled failure", {
    error: error instanceof Error ? error.message : String(error),
  });
  process.exitCode = 1;
});
