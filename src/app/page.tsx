import {
  FeaturedReleaseSection,
  HomeHeroSection,
  SocialStripSection,
  UpcomingShowsSection,
} from "@/components/home";
import { featuredRelease } from "@/data/featuredRelease";
import { homeHero } from "@/data/homeHero";
import { socialFeed } from "@/data/socialFeed";
import { upcomingShows } from "@/data/upcomingShows";

export default function HomePage() {
  return (
    <div className="bg-street-black min-h-screen">
      <HomeHeroSection hero={homeHero} />

      <UpcomingShowsSection shows={upcomingShows} />
      <FeaturedReleaseSection release={featuredRelease} />
      <SocialStripSection feed={socialFeed} />
    </div>
  );
}
