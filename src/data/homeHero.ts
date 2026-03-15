export interface HeroAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export interface HomeHeroData {
  eyebrow: string;
  headline: string;
  supportingCopy: string;
  microCopy: string;
  actions: HeroAction[];
  highlights: Array<{
    label: string;
    value: string;
  }>;
  featureCards: Array<{
    title: string;
    subtitle: string;
    accent: "red" | "yellow";
  }>;
}

export const homeHero: HomeHeroData = {
  eyebrow: "Artist Platform Prototype",
  headline: "KING ORGASMUS WORLD BUILT FOR RELEASES, SHOWS, AND DROPS",
  supportingCopy:
    "A sharper front page for the artist: new music up front, live energy in motion, and merch positioned like part of the same cultural moment.",
  microCopy:
    "Demo-first homepage direction with premium hierarchy and strong above-the-fold presence.",
  actions: [
    {
      label: "Shop the Drop",
      href: "/produkte",
      variant: "primary",
    },
    {
      label: "Upcoming Shows",
      href: "#upcoming-shows-heading",
      variant: "secondary",
    },
  ],
  highlights: [
    {
      label: "Latest Release",
      value: "Neon Nachte",
    },
    {
      label: "Next City",
      value: "Wien 11 APR",
    },
    {
      label: "Live Status",
      value: "Active Cycle",
    },
  ],
  featureCards: [
    {
      title: "Release",
      subtitle: "New single and visual world ready to push traffic into merch and social.",
      accent: "red",
    },
    {
      title: "Shows",
      subtitle: "Upcoming dates keep the brand feeling current, physical, and in motion.",
      accent: "yellow",
    },
  ],
};
