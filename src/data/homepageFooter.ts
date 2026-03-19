export interface HomepageFooterLink {
  label: string;
  href: string;
}

export interface HomepageFooterData {
  artistName: string;
  brandLine: string;
  socialLinks: HomepageFooterLink[];
  copyright: string;
}

export const homepageFooter: HomepageFooterData = {
  artistName: "King Orgasmus",
  brandLine: "Music, merch, releases, and presence built into one premium artist platform.",
  socialLinks: [
    { label: "Instagram", href: "#instagram-artist" },
    { label: "Spotify", href: "#spotify-artist" },
    { label: "YouTube", href: "#youtube-artist" },
  ],
  copyright: `© ${new Date().getFullYear()} King Orgasmus. Demo artist platform presentation.`,
};
