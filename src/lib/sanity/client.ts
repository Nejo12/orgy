import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

type SanityImageSource = Parameters<ReturnType<typeof createImageUrlBuilder>["image"]>[0];

// Sanity client configuration
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-03-10", // Use current date
  useCdn: process.env.NODE_ENV === "production", // Use CDN in production
  token: process.env.SANITY_API_TOKEN, // For write operations
});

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
