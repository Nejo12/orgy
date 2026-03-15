import {
  ArtistLegacySection,
  FeaturedReleaseSection,
  FeaturedMerchSection,
  HomeHeroSection,
  SocialStripSection,
  UpcomingShowsSection,
} from "@/components/home";
import { artistLegacy } from "@/data/artistLegacy";
import { featuredMerch } from "@/data/featuredMerch";
import { homepageContent } from "@/lib/homepage-content";

export default function HomePage() {
  return (
    <div className="bg-street-black min-h-screen">
      <HomeHeroSection hero={homepageContent.hero} />

      <FeaturedMerchSection merch={featuredMerch} />
      <UpcomingShowsSection content={homepageContent.upcomingShowsSection} />
      <FeaturedReleaseSection release={homepageContent.featuredRelease} />
      <SocialStripSection feed={homepageContent.socialFeed} />
      <ArtistLegacySection legacy={artistLegacy} />
    </div>
  );
}
