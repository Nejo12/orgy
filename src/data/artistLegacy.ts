export interface ArtistLegacyHighlight {
  label: string;
  value: string;
  note: string;
}

export interface ArtistLegacySectionData {
  sectionLabel: string;
  heading: string;
  story: string;
  positioning: string;
  highlights: ArtistLegacyHighlight[];
  featuredMilestone: {
    label: string;
    title: string;
    description: string;
  };
}

export const artistLegacy: ArtistLegacySectionData = {
  sectionLabel: "Artist Legacy",
  heading: "A Voice Built From Shock, Street Pressure, And Cultural Memory",
  story:
    "King Orgasmus stands for a body of work that shaped an era, pushed reactions, and stayed impossible to ignore. The platform should carry that weight, not flatten it into a generic merch page.",
  positioning:
    "This demo positions the artist as a living archive of releases, shows, controversy, and loyal audience energy.",
  highlights: [
    {
      label: "Years Active",
      value: "20+",
      note: "Decades of output and presence across music and visual culture.",
    },
    {
      label: "Movement",
      value: "Berlin Rap",
      note: "A name tied to a harder, more confrontational underground lineage.",
    },
    {
      label: "Cultural Impact",
      value: "Cult Status",
      note: "A catalogue and persona that still trigger recognition and reaction.",
    },
  ],
  featuredMilestone: {
    label: "Featured Milestone",
    title: "From provocation to lasting iconography",
    description:
      "The artist legacy section anchors the homepage in identity first, so every release, show, and merch drop feels connected to a larger story.",
  },
};
