import { describe, expect, it } from "vitest";
import { buildHomepageContent, homepageContent } from "./homepage-content";

describe("buildHomepageContent", () => {
  it("returns the demo fallback content by default", () => {
    expect(homepageContent.hero.headline).toBe(
      "KING ORGASMUS WORLD BUILT FOR RELEASES, SHOWS, AND DROPS"
    );
    expect(homepageContent.featuredRelease.title).toBe("Neon Nachte");
    expect(homepageContent.upcomingShowsSection.heading).toBe("Upcoming Shows");
    expect(homepageContent.upcomingShowsSection.shows).toHaveLength(3);
    expect(homepageContent.socialFeed.actions).toHaveLength(3);
  });

  it("merges CMS-ready overrides for hero, release, shows, and social links", () => {
    const content = buildHomepageContent({
      demoHero: {
        headline: "UPDATED DEMO HEADLINE",
        actions: [{ label: "Enter Demo", href: "/demo", variant: "secondary" }],
      },
      featuredReleaseSection: {
        title: "Midnight Signal",
        actions: [{ label: "Watch Visual", href: "/visual", variant: "ghost" }],
      },
      upcomingShowsSection: {
        heading: "Touring Now",
        scheduleNote: "Managed as one clean content block.",
        items: [
          {
            id: "berlin-demo",
            date: {
              iso: "2026-06-06",
              day: "06",
              month: "JUN",
              weekday: "Samstag",
            },
            city: "Berlin",
            venue: "Columbiahalle",
            cta: {
              label: "Tickets",
              href: "/tickets/berlin",
              kind: "tickets",
              tone: "live",
            },
          },
        ],
      },
      socialSection: {
        heading: "Fan Signals",
        actions: [{ label: "Follow IG", href: "/instagram", variant: "primary" }],
      },
    });

    expect(content.hero.headline).toBe("UPDATED DEMO HEADLINE");
    expect(content.hero.actions).toEqual([
      { label: "Enter Demo", href: "/demo", variant: "secondary" },
    ]);
    expect(content.featuredRelease.title).toBe("Midnight Signal");
    expect(content.featuredRelease.actions).toEqual([
      { label: "Watch Visual", href: "/visual", variant: "ghost" },
    ]);
    expect(content.upcomingShowsSection.heading).toBe("Touring Now");
    expect(content.upcomingShowsSection.scheduleNote).toBe("Managed as one clean content block.");
    expect(content.upcomingShowsSection.shows).toEqual([
      {
        id: "berlin-demo",
        date: {
          iso: "2026-06-06",
          day: "06",
          month: "JUN",
          weekday: "Samstag",
        },
        city: "Berlin",
        venue: "Columbiahalle",
        cta: {
          label: "Tickets",
          href: "/tickets/berlin",
          kind: "tickets",
          tone: "live",
        },
      },
    ]);
    expect(content.socialFeed.heading).toBe("Fan Signals");
    expect(content.socialFeed.actions).toEqual([
      { label: "Follow IG", href: "/instagram", variant: "primary" },
    ]);
    expect(content.socialFeed.posts).toEqual(homepageContent.socialFeed.posts);
  });
});
