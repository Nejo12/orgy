export interface SocialPost {
  id: string;
  platform: "Instagram" | "YouTube" | "Spotify" | "TikTok";
  format: string;
  title: string;
  caption: string;
  accent: "red" | "yellow" | "white";
  image: {
    src: string;
    alt: string;
  };
  metrics: {
    primaryLabel: string;
    primaryValue: string;
    secondaryLabel: string;
    secondaryValue: string;
  };
}

export interface SocialAction {
  label: string;
  href: string;
  variant: "primary" | "secondary" | "ghost";
}

export interface SocialFeedSectionData {
  sectionLabel: string;
  heading: string;
  supportingCopy: string;
  posts: SocialPost[];
  actions: SocialAction[];
}

export const socialFeed: SocialFeedSectionData = {
  sectionLabel: "Social Proof",
  heading: "Instagram / Social Strip",
  supportingCopy:
    "Schnelle Signale von draussen: neue Clips, Studio-Momente, Crowd-energy und Release-Content. Die Seite wirkt sofort aktiver, nahbarer und im Takt mit der Fanbase.",
  posts: [
    {
      id: "ig-backstage-reel",
      platform: "Instagram",
      format: "Backstage Reel",
      title: "Vienna soundcheck",
      caption: "Backstage before doors. Smoke, bass, and the first crowd push.",
      accent: "red",
      image: {
        src: "/artist-assets/social/ig-backstage-reel.jpg",
        alt: "Lifestyle photo used for the Vienna soundcheck social card",
      },
      metrics: {
        primaryLabel: "Views",
        primaryValue: "84K",
        secondaryLabel: "Comments",
        secondaryValue: "312",
      },
    },
    {
      id: "yt-live-cut",
      platform: "YouTube",
      format: "Live Cut",
      title: "Gasometer crowd clip",
      caption: "A fast cut from the front row to the hook drop and full-room response.",
      accent: "white",
      image: {
        src: "/artist-assets/social/yt-live-cut.jpg",
        alt: "Dark hoodie photo used for the Gasometer crowd clip social card",
      },
      metrics: {
        primaryLabel: "Views",
        primaryValue: "126K",
        secondaryLabel: "Likes",
        secondaryValue: "9.4K",
      },
    },
    {
      id: "spotify-canvas",
      platform: "Spotify",
      format: "Canvas Loop",
      title: "Neon Nachte in rotation",
      caption: "The latest single is moving across playlists and pushing the release story.",
      accent: "yellow",
      image: {
        src: "/artist-assets/social/spotify-canvas.jpg",
        alt: "Vinyl mockup used for the Neon Nachte in rotation social card",
      },
      metrics: {
        primaryLabel: "Streams",
        primaryValue: "241K",
        secondaryLabel: "Playlist Adds",
        secondaryValue: "5.1K",
      },
    },
    {
      id: "ig-photo-dump",
      platform: "Instagram",
      format: "Photo Dump",
      title: "Merch table after midnight",
      caption: "Post-show fragments: sold-out pieces, crowd shots, and studio-polished detail.",
      accent: "red",
      image: {
        src: "/artist-assets/social/ig-photo-dump.jpg",
        alt: "Shirt product image used for the merch table after midnight social card",
      },
      metrics: {
        primaryLabel: "Saves",
        primaryValue: "2.8K",
        secondaryLabel: "Shares",
        secondaryValue: "1.1K",
      },
    },
  ],
  actions: [
    {
      label: "Follow on Instagram",
      href: "#instagram-artist",
      variant: "primary",
    },
    {
      label: "Watch on YouTube",
      href: "#youtube-artist",
      variant: "secondary",
    },
    {
      label: "Listen on Spotify",
      href: "#spotify-artist",
      variant: "ghost",
    },
  ],
};
