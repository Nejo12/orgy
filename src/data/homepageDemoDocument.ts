import type { SanityHomepageContent } from "@/lib/homepage-content";

export const homepageDemoDocument: SanityHomepageContent = {
  demoHero: {
    eyebrow: "Artist Platform Prototype",
    headline: "KING ORGASMUS WORLD BUILT FOR RELEASES, SHOWS, AND DROPS",
    supportingCopy:
      "A sharper front page for the artist: new music up front, live energy in motion, and merch positioned like part of the same cultural moment.",
    microCopy:
      "Structured demo content keeps headline, release push, and live dates easy to update from one homepage document.",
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
  },
  featuredReleaseSection: {
    id: "orgy-neon-nachte",
    sectionLabel: "Featured Release",
    title: "Neon Nachte",
    format: "Single + Video",
    releaseNote: "Out now on all major platforms",
    supportingCopy:
      "Der neue Release verbindet dunklen Druck, Hook-Momentum und die Bildwelt, die auch den Merch und die Live-Shows tragt. Genau der richtige Anker fur die Homepage.",
    artwork: {
      alt: "Featured release artwork placeholder for Neon Nachte",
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
  },
  upcomingShowsSection: {
    sectionLabel: "Live Dates",
    heading: "Upcoming Shows",
    supportingCopy:
      "Neue Termine, neue Stadte, derselbe Druck. Die nachsten Shows halten die Plattform lebendig und geben dem Demo sofort Bewegung.",
    scheduleNote:
      "Cities, CTA states, and support lines can be updated cleanly without touching layout.",
    items: [
      {
        id: "wien-gasometer",
        date: {
          iso: "2026-04-11",
          day: "11",
          month: "APR",
          weekday: "Samstag",
        },
        city: "Wien",
        venue: "Gasometer",
        support: "Album set + guest appearances",
        cta: {
          label: "Tickets",
          href: "#tickets-wien",
          kind: "tickets",
          tone: "live",
        },
      },
      {
        id: "linz-posthof",
        date: {
          iso: "2026-04-24",
          day: "24",
          month: "APR",
          weekday: "Freitag",
        },
        city: "Linz",
        venue: "Posthof",
        support: "Late-night club show",
        cta: {
          label: "Fast ausverkauft",
          href: "#tickets-linz",
          kind: "tickets",
          tone: "soon",
        },
      },
      {
        id: "graz-orpheum",
        date: {
          iso: "2026-05-08",
          day: "08",
          month: "MAI",
          weekday: "Freitag",
        },
        city: "Graz",
        venue: "Orpheum Extra",
        support: "Special guests tba",
        cta: {
          label: "Sold out",
          kind: "status",
          tone: "sold-out",
        },
      },
    ],
  },
  socialSection: {
    sectionLabel: "Social Proof",
    heading: "Instagram / Social Strip",
    supportingCopy:
      "Schnelle Signale von draussen: neue Clips, Studio-Momente, Crowd-energy und Release-Content. Die Seite wirkt sofort aktiver, nahbarer und im Takt mit der Fanbase.",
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
  },
};
