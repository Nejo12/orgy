import { featuredRelease, type FeaturedRelease, type ReleaseAction } from "@/data/featuredRelease";
import { homeHero, type HeroAction, type HomeHeroData } from "@/data/homeHero";
import { homepageDemoDocument } from "@/data/homepageDemoDocument";
import { socialFeed, type SocialAction, type SocialFeedSectionData } from "@/data/socialFeed";
import {
  upcomingShowsSection,
  type UpcomingShow,
  type UpcomingShowsSectionData,
} from "@/data/upcomingShows";

type HeroHighlight = HomeHeroData["highlights"][number];
type HeroFeatureCard = HomeHeroData["featureCards"][number];

interface SanityHeroContent {
  eyebrow?: string | null;
  headline?: string | null;
  supportingCopy?: string | null;
  microCopy?: string | null;
  actions?: Array<Partial<HeroAction> | null> | null;
  highlights?: Array<Partial<HeroHighlight> | null> | null;
  featureCards?: Array<Partial<HeroFeatureCard> | null> | null;
}

interface SanityReleaseArtwork {
  alt?: string | null;
  stamp?: string | null;
  placeholderTitle?: string | null;
  placeholderSubtitle?: string | null;
}

interface SanityFeaturedReleaseContent {
  id?: string | null;
  sectionLabel?: string | null;
  title?: string | null;
  format?: string | null;
  releaseNote?: string | null;
  supportingCopy?: string | null;
  artwork?: SanityReleaseArtwork | null;
  actions?: Array<Partial<ReleaseAction> | null> | null;
}

interface SanityShowDate {
  iso?: string | null;
  day?: string | null;
  month?: string | null;
  weekday?: string | null;
}

interface SanityShowCta {
  label?: string | null;
  href?: string | null;
  kind?: UpcomingShow["cta"]["kind"] | null;
  tone?: UpcomingShow["cta"]["tone"] | null;
}

interface SanityUpcomingShow {
  id?: string | null;
  date?: SanityShowDate | null;
  city?: string | null;
  venue?: string | null;
  support?: string | null;
  cta?: SanityShowCta | null;
}

interface SanityUpcomingShowsSectionContent {
  sectionLabel?: string | null;
  heading?: string | null;
  supportingCopy?: string | null;
  scheduleNote?: string | null;
  items?: Array<SanityUpcomingShow | null> | null;
}

interface SanitySocialSectionContent {
  sectionLabel?: string | null;
  heading?: string | null;
  supportingCopy?: string | null;
  actions?: Array<Partial<SocialAction> | null> | null;
}

export interface SanityHomepageContent {
  demoHero?: SanityHeroContent | null;
  featuredReleaseSection?: SanityFeaturedReleaseContent | null;
  upcomingShowsSection?: SanityUpcomingShowsSectionContent | null;
  socialSection?: SanitySocialSectionContent | null;
}

export interface HomepageContent {
  hero: HomeHeroData;
  featuredRelease: FeaturedRelease;
  upcomingShowsSection: UpcomingShowsSectionData;
  socialFeed: SocialFeedSectionData;
}

function mergeHeroActions(actions?: SanityHeroContent["actions"]): HeroAction[] {
  const nextActions =
    actions
      ?.map((action) => {
        if (!action?.label || !action.href) {
          return null;
        }

        return {
          label: action.label,
          href: action.href,
          variant: action.variant ?? "primary",
        } satisfies HeroAction;
      })
      .filter((action): action is HeroAction => action !== null) ?? [];

  return nextActions.length > 0 ? nextActions : homeHero.actions;
}

function mergeHeroHighlights(highlights?: SanityHeroContent["highlights"]): HeroHighlight[] {
  const nextHighlights =
    highlights
      ?.map((highlight) => {
        if (!highlight?.label || !highlight.value) {
          return null;
        }

        return {
          label: highlight.label,
          value: highlight.value,
        } satisfies HeroHighlight;
      })
      .filter((highlight): highlight is HeroHighlight => highlight !== null) ?? [];

  return nextHighlights.length > 0 ? nextHighlights : homeHero.highlights;
}

function mergeHeroFeatureCards(cards?: SanityHeroContent["featureCards"]): HeroFeatureCard[] {
  const nextCards =
    cards
      ?.map((card) => {
        if (!card?.title || !card.subtitle) {
          return null;
        }

        return {
          title: card.title,
          subtitle: card.subtitle,
          accent: card.accent ?? "red",
        } satisfies HeroFeatureCard;
      })
      .filter((card): card is HeroFeatureCard => card !== null) ?? [];

  return nextCards.length > 0 ? nextCards : homeHero.featureCards;
}

function buildHeroContent(content?: SanityHeroContent | null): HomeHeroData {
  return {
    eyebrow: content?.eyebrow ?? homeHero.eyebrow,
    headline: content?.headline ?? homeHero.headline,
    supportingCopy: content?.supportingCopy ?? homeHero.supportingCopy,
    microCopy: content?.microCopy ?? homeHero.microCopy,
    actions: mergeHeroActions(content?.actions),
    highlights: mergeHeroHighlights(content?.highlights),
    featureCards: mergeHeroFeatureCards(content?.featureCards),
  };
}

function mergeReleaseActions(actions?: SanityFeaturedReleaseContent["actions"]): ReleaseAction[] {
  const nextActions =
    actions
      ?.map((action) => {
        if (!action?.label || !action.href) {
          return null;
        }

        return {
          label: action.label,
          href: action.href,
          variant: action.variant ?? "primary",
        } satisfies ReleaseAction;
      })
      .filter((action): action is ReleaseAction => action !== null) ?? [];

  return nextActions.length > 0 ? nextActions : featuredRelease.actions;
}

function buildFeaturedReleaseContent(
  content?: SanityFeaturedReleaseContent | null
): FeaturedRelease {
  return {
    id: content?.id ?? featuredRelease.id,
    sectionLabel: content?.sectionLabel ?? featuredRelease.sectionLabel,
    title: content?.title ?? featuredRelease.title,
    format: content?.format ?? featuredRelease.format,
    releaseNote: content?.releaseNote ?? featuredRelease.releaseNote,
    supportingCopy: content?.supportingCopy ?? featuredRelease.supportingCopy,
    artwork: {
      src: featuredRelease.artwork.src,
      alt: content?.artwork?.alt ?? featuredRelease.artwork.alt,
      stamp: content?.artwork?.stamp ?? featuredRelease.artwork.stamp,
      placeholderTitle:
        content?.artwork?.placeholderTitle ?? featuredRelease.artwork.placeholderTitle,
      placeholderSubtitle:
        content?.artwork?.placeholderSubtitle ?? featuredRelease.artwork.placeholderSubtitle,
    },
    actions: mergeReleaseActions(content?.actions),
  };
}

function buildUpcomingShowsContent(
  content?: SanityHomepageContent["upcomingShowsSection"]
): UpcomingShowsSectionData {
  const nextShows =
    content?.items?.reduce<UpcomingShow[]>((items, show) => {
      if (!show?.id || !show.city || !show.venue || !show.date?.iso || !show.cta?.label) {
        return items;
      }

      const nextShow: UpcomingShow = {
        id: show.id,
        date: {
          iso: show.date.iso,
          day: show.date.day ?? "01",
          month: show.date.month ?? "JAN",
          weekday: show.date.weekday ?? "Freitag",
        },
        city: show.city,
        venue: show.venue,
        cta: {
          label: show.cta.label,
          href: show.cta.href ?? undefined,
          kind: show.cta.kind ?? "tickets",
          tone: show.cta.tone ?? "live",
        },
      };

      if (show.support) {
        nextShow.support = show.support;
      }

      items.push(nextShow);
      return items;
    }, []) ?? [];

  return {
    sectionLabel: content?.sectionLabel ?? upcomingShowsSection.sectionLabel,
    heading: content?.heading ?? upcomingShowsSection.heading,
    supportingCopy: content?.supportingCopy ?? upcomingShowsSection.supportingCopy,
    scheduleNote: content?.scheduleNote ?? upcomingShowsSection.scheduleNote,
    shows: nextShows.length > 0 ? nextShows : upcomingShowsSection.shows,
  };
}

function mergeSocialActions(actions?: SanitySocialSectionContent["actions"]): SocialAction[] {
  const nextActions =
    actions
      ?.map((action) => {
        if (!action?.label || !action.href) {
          return null;
        }

        return {
          label: action.label,
          href: action.href,
          variant: action.variant ?? "primary",
        } satisfies SocialAction;
      })
      .filter((action): action is SocialAction => action !== null) ?? [];

  return nextActions.length > 0 ? nextActions : socialFeed.actions;
}

function buildSocialFeedContent(
  content?: SanitySocialSectionContent | null
): SocialFeedSectionData {
  return {
    sectionLabel: content?.sectionLabel ?? socialFeed.sectionLabel,
    heading: content?.heading ?? socialFeed.heading,
    supportingCopy: content?.supportingCopy ?? socialFeed.supportingCopy,
    posts: socialFeed.posts,
    actions: mergeSocialActions(content?.actions),
  };
}

export function buildHomepageContent(content?: SanityHomepageContent | null): HomepageContent {
  return {
    hero: buildHeroContent(content?.demoHero),
    featuredRelease: buildFeaturedReleaseContent(content?.featuredReleaseSection),
    upcomingShowsSection: buildUpcomingShowsContent(content?.upcomingShowsSection),
    socialFeed: buildSocialFeedContent(content?.socialSection),
  };
}

export const homepageContent = buildHomepageContent(homepageDemoDocument);
