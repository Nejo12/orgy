import {
  FeaturedReleaseSection,
  SocialStripSection,
  UpcomingShowsSection,
} from "@/components/home";
import { featuredRelease } from "@/data/featuredRelease";
import { socialFeed } from "@/data/socialFeed";
import { upcomingShows } from "@/data/upcomingShows";

export default function HomePage() {
  return (
    <div className="bg-street-black min-h-screen">
      <section className="relative flex min-h-[72vh] items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(227,30,36,0.18),_transparent_34%),linear-gradient(180deg,_rgba(10,10,10,0.86),_rgba(10,10,10,1))]" />

        <div className="relative text-center">
          <p className="text-concrete-400 mb-4 text-sm font-semibold tracking-[0.45em] uppercase">
            Demo Prototype
          </p>
          <h1 className="font-bebas text-hero text-street-red animate-diagonal-slide mb-4">
            STREETSHOP.AT
          </h1>
          <p className="text-concrete-300 mx-auto mb-8 max-w-2xl text-xl md:text-2xl">
            Artist platform prototype for merch, releases, and live presence.
          </p>
          <div className="bg-street-yellow mx-auto h-1 w-32" />
        </div>
      </section>

      <UpcomingShowsSection shows={upcomingShows} />
      <FeaturedReleaseSection release={featuredRelease} />
      <SocialStripSection feed={socialFeed} />
    </div>
  );
}
