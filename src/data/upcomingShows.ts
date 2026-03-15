export interface UpcomingShow {
  id: string;
  date: {
    iso: string;
    day: string;
    month: string;
    weekday: string;
  };
  city: string;
  venue: string;
  support?: string;
  cta: {
    label: string;
    href?: string;
    kind: "tickets" | "status";
    tone: "live" | "soon" | "sold-out";
  };
}

export interface UpcomingShowsSectionData {
  sectionLabel: string;
  heading: string;
  supportingCopy: string;
  scheduleNote: string;
  shows: UpcomingShow[];
}

export const upcomingShows: UpcomingShow[] = [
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
];

export const upcomingShowsSection: UpcomingShowsSectionData = {
  sectionLabel: "Live Dates",
  heading: "Upcoming Shows",
  supportingCopy:
    "Neue Termine, neue Stadte, derselbe Druck. Die nachsten Shows halten die Plattform lebendig und geben dem Demo sofort Bewegung.",
  scheduleNote: "Demo schedule for homepage presentation",
  shows: upcomingShows,
};
