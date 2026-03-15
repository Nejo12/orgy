import {
  ArtistLegacySection,
  DemoStorySection,
  FeaturedReleaseSection,
  FeaturedMerchSection,
  HomeDemoFooter,
  HomeHeroSection,
  HomeSectionNav,
  SocialStripSection,
  UpcomingShowsSection,
} from "@/components/home";
import { demoStory } from "@/data/demoStory";
import { homepageFooter } from "@/data/homepageFooter";
import { artistLegacy } from "@/data/artistLegacy";
import { featuredMerch } from "@/data/featuredMerch";
import { homepageContent } from "@/lib/homepage-content";

export default function HomePage() {
  return (
    <div className="bg-street-black relative min-h-screen overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.05),_transparent_18%),radial-gradient(circle_at_15%_10%,_rgba(227,30,36,0.16),_transparent_28%),radial-gradient(circle_at_85%_18%,_rgba(255,198,0,0.08),_transparent_24%),linear-gradient(180deg,_rgba(10,10,10,1),_rgba(14,14,14,0.98)_22%,_rgba(10,10,10,1)_100%)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative">
        <HomeHeroSection hero={homepageContent.hero} />
        <HomeSectionNav />

        <FeaturedMerchSection merch={featuredMerch} />
        <UpcomingShowsSection content={homepageContent.upcomingShowsSection} />
        <FeaturedReleaseSection release={homepageContent.featuredRelease} />
        <SocialStripSection feed={homepageContent.socialFeed} />
        <ArtistLegacySection legacy={artistLegacy} />
        <DemoStorySection story={demoStory} />
        <HomeDemoFooter footer={homepageFooter} />
      </div>
    </div>
  );
}
