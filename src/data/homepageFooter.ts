export interface HomepageFooterLink {
  label: string;
  href: string;
}

export interface HomepageFooterData {
  artistName: string;
  socialLinks: HomepageFooterLink[];
  copyright: string;
}

export const homepageFooter: HomepageFooterData = {
  artistName: "King Orgasmus",
  socialLinks: [
    { label: "Instagram", href: "#instagram-artist" },
    { label: "Spotify", href: "#spotify-artist" },
    { label: "YouTube", href: "#youtube-artist" },
  ],
  copyright: `© ${new Date().getFullYear()} King Orgasmus. Demo artist platform presentation.`,
};
