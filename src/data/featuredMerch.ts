export interface FeaturedMerchProduct {
  id: string;
  name: string;
  price: number;
  href: string;
  ctaLabel: string;
  dropLabel: string;
  supportingCopy: string;
  accent: "red" | "yellow" | "white";
  artwork: {
    src: string;
    alt: string;
    overline: string;
    title: string;
    subtitle: string;
  };
}

export interface FeaturedMerchSectionData {
  sectionLabel: string;
  heading: string;
  supportingCopy: string;
  products: FeaturedMerchProduct[];
}

export const featuredMerch: FeaturedMerchSectionData = {
  sectionLabel: "Featured Merch",
  heading: "Curated Drop Selection",
  supportingCopy:
    "Merch should feel like part of the release world, not a default storefront. This section frames the strongest pieces like a premium artist drop.",
  products: [
    {
      id: "neon-nachte-hoodie",
      name: "Neon Nachte Hoodie",
      price: 89,
      href: "/produkte",
      ctaLabel: "Shop Now",
      dropLabel: "Lead Piece",
      supportingCopy:
        "Heavyweight black hoodie built around the latest single artwork and live-cycle mood.",
      accent: "red",
      artwork: {
        src: "/artist-assets/merch/neon-nachte-hoodie.jpg",
        alt: "Black hoodie asset used for the Neon Nachte Hoodie merch card",
        overline: "Front + Back Print",
        title: "NEON",
        subtitle: "HOODIE",
      },
    },
    {
      id: "gasometer-tee",
      name: "Gasometer Tee",
      price: 42,
      href: "/produkte",
      ctaLabel: "View Product",
      dropLabel: "Show Night",
      supportingCopy:
        "A sharp tour-style tee tied to the live dates and crowd energy in the demo story.",
      accent: "yellow",
      artwork: {
        src: "/artist-assets/merch/gasometer-tee.png",
        alt: "Black tee asset used for the Gasometer Tee merch card",
        overline: "Limited Venue Run",
        title: "GASO",
        subtitle: "TEE",
      },
    },
    {
      id: "midnight-cap",
      name: "Midnight Cap",
      price: 34,
      href: "/produkte",
      ctaLabel: "View Product",
      dropLabel: "Accessory",
      supportingCopy:
        "Minimal cap with aggressive branding, made to round out the drop without diluting it.",
      accent: "white",
      artwork: {
        src: "/artist-assets/merch/midnight-cap.jpg",
        alt: "Black basecap asset used for the Midnight Cap merch card",
        overline: "Embroidered Front",
        title: "MIDNIGHT",
        subtitle: "CAP",
      },
    },
  ],
};
