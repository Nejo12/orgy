export interface DemoStorySectionData {
  sectionLabel: string;
  headline: string;
  supportingCopy: string;
  proofLine: string;
  highlights: string[];
}

export const demoStory: DemoStorySectionData = {
  sectionLabel: "Platform Vision",
  headline: "Not just merch. A sharper home for releases, live moments, and culture.",
  supportingCopy:
    "This demo positions Streetshop as an artist platform: music, live dates, cultural signals, and product drops working together instead of living on disconnected pages.",
  proofLine:
    "The pitch is simple: one premium system that can flex from release campaigns to merch drops without losing the artist identity.",
  highlights: ["Releases", "Live Dates", "Merch Drops", "Fan Signals"],
};
