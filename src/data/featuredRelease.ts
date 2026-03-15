export interface ReleaseAction {
  label: string;
  href: string;
  variant: "primary" | "secondary" | "ghost";
}

export interface FeaturedRelease {
  id: string;
  sectionLabel: string;
  title: string;
  format: string;
  releaseNote: string;
  supportingCopy: string;
  artwork: {
    src?: string;
    alt: string;
    stamp: string;
    placeholderTitle: string;
    placeholderSubtitle: string;
  };
  actions: ReleaseAction[];
}

export const featuredRelease: FeaturedRelease = {
  id: "orgy-neon-nachte",
  sectionLabel: "Featured Release",
  title: "Neon Nachte",
  format: "Single + Video",
  releaseNote: "Out now on all major platforms",
  supportingCopy:
    "Der neue Release verbindet dunklen Druck, Hook-Momentum und die Bildwelt, die auch den Merch und die Live-Shows tragt. Genau der richtige Anker fur die Homepage.",
  artwork: {
    src: "/artist-assets/releases/featured-release-eros.jpg",
    alt: "King Orgasmus One Eros release artwork used for the featured release block",
    stamp: "Latest Drop",
    placeholderTitle: "NEON",
    placeholderSubtitle: "NACHTE",
  },
  actions: [
    {
      label: "Listen Now",
      href: "#listen-neon-nachte",
      variant: "primary",
    },
    {
      label: "Watch Video",
      href: "#watch-neon-nachte",
      variant: "secondary",
    },
    {
      label: "Stream on Spotify",
      href: "#spotify-neon-nachte",
      variant: "ghost",
    },
  ],
};
