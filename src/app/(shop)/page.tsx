import {
  ArtistLegacySection,
  DemoStorySection,
  FeaturedMerchSection,
  FeaturedReleaseSection,
  HomeDemoFooter,
  HomeHeroSection,
  HomeSectionNav,
  SocialStripSection,
  UpcomingShowsSection,
} from "@/components/home";
import { homePageContentClasses } from "@/components/home/styles";
import { artistLegacy } from "@/data/artistLegacy";
import { demoStory } from "@/data/demoStory";
import { featuredMerch } from "@/data/featuredMerch";
import { homepageContent } from "@/lib/homepage-content";
import { homepageFooter } from "@/data/homepageFooter";

export default function HomePage() {
  return (
    <div className="home-stage bg-street-black relative min-h-screen" style={{ overflowX: "clip" }}>
      <div className="home-stage-grid" aria-hidden />
      <div className="home-stage-glow" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.05),_transparent_16%),radial-gradient(circle_at_14%_8%,_rgba(227,30,36,0.16),_transparent_25%),radial-gradient(circle_at_86%_18%,_rgba(255,198,0,0.08),_transparent_22%),radial-gradient(circle_at_50%_64%,_rgba(255,255,255,0.03),_transparent_26%),linear-gradient(180deg,_rgba(10,10,10,1),_rgba(15,15,15,0.98)_18%,_rgba(12,12,12,1)_56%,_rgba(8,8,8,1)_100%)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-x-[8%] top-[18rem] h-40 bg-[radial-gradient(circle,_rgba(255,255,255,0.05),_transparent_68%)] blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 top-[36rem] h-64 bg-[radial-gradient(circle,_rgba(227,30,36,0.08),_transparent_56%)] blur-3xl" />
      <div className="pointer-events-none absolute inset-x-[10%] top-[88rem] h-52 bg-[radial-gradient(circle,_rgba(255,255,255,0.035),_transparent_68%)] blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-[22rem] h-72 bg-[radial-gradient(circle,_rgba(255,198,0,0.06),_transparent_54%)] blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className={`${homePageContentClasses} relative z-[1]`}>
        <HomeHeroSection hero={homepageContent.hero} />
      </div>

      <HomeSectionNav />

      <div className={`${homePageContentClasses} relative z-[1]`}>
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

// Metadata
export const metadata = {
  title: "Streetshop.at | Official King Orgasmus Merch Store",
  description:
    "Authentische Street Culture aus Österreich. Der offizielle Merch Store von King Orgasmus. Exklusive Streetwear, Caps, Hoodies und mehr.",
  openGraph: {
    title: "Streetshop.at | Official King Orgasmus Merch Store",
    description:
      "Authentische Street Culture aus Österreich. Der offizielle Merch Store von King Orgasmus.",
    type: "website",
  },
};
