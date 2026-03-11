import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

type SanityImageSource = Parameters<ReturnType<typeof createImageUrlBuilder>["image"]>[0];

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = "2024-03-10";

// Default read client for published content.
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: process.env.NODE_ENV === "production",
});

// Authenticated client for draft/preview/write flows when needed.
export const authenticatedClient = process.env.SANITY_API_TOKEN
  ? client.withConfig({
      token: process.env.SANITY_API_TOKEN,
      useCdn: false,
    })
  : client;

// Image URL builder
const builder = createImageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

// Helper to get image URL with specific dimensions
export function getImageUrl(source: SanityImageSource, width?: number, height?: number): string {
  let image = urlFor(source).auto("format").fit("max");

  if (width) image = image.width(width);
  if (height) image = image.height(height);

  return image.url();
}
