import Image from "next/image";
import Link from "next/link";
import type { SocialAction, SocialFeedSectionData, SocialPost } from "@/data/socialFeed";
import RevealInView from "./RevealInView";
import {
  homeCtaBaseClasses,
  homeCtaClasses,
  homeEyebrowAccentClasses,
  homeEyebrowClasses,
  homeInteractiveCardClasses,
  homeMediaFrameClasses,
  homeMetricTileClasses,
  homeSectionMetaClasses,
  homeSectionIntroClasses,
  homeSectionPanelClasses,
  homeSectionCopyClasses,
  homeSectionHeadingClasses,
  homeSectionShellClasses,
  homeSoftHoverClasses,
} from "./styles";

interface SocialStripSectionProps {
  feed: SocialFeedSectionData;
}

const actionClasses: Record<SocialAction["variant"], string> = {
  primary: homeCtaClasses.primary,
  secondary: homeCtaClasses.accent,
  ghost: homeCtaClasses.secondary,
};

const accentClasses: Record<SocialPost["accent"], string> = {
  red: "from-street-red/25 via-street-red/10 to-transparent",
  yellow: "from-street-yellow/20 via-street-yellow/8 to-transparent",
  white: "from-white/18 via-white/8 to-transparent",
};

export default function SocialStripSection({ feed }: SocialStripSectionProps) {
  return (
    <section
      id="social-strip"
      aria-labelledby="social-strip-heading"
      className={`bg-street-black ${homeSectionShellClasses}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.05),_transparent_25%),linear-gradient(180deg,_rgba(20,20,20,0.94),_rgba(10,10,10,1))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(circle,_rgba(255,255,255,0.05),_transparent_68%)] blur-3xl" />

      <RevealInView className="relative container mx-auto px-4" delay={0.06}>
        <div className={homeSectionIntroClasses}>
          <div className="max-w-2xl">
            <p className={homeEyebrowClasses}>
              <span className={homeEyebrowAccentClasses} />
              {feed.sectionLabel}
            </p>
            <h2 id="social-strip-heading" className={homeSectionHeadingClasses}>
              {feed.heading}
            </h2>
            <p className={homeSectionCopyClasses}>{feed.supportingCopy}</p>
          </div>

          <div
            className={`${homeSectionPanelClasses} ${homeSoftHoverClasses} flex flex-col gap-4 md:max-w-md md:items-end`}
          >
            <p className="text-concrete-500 self-start text-[11px] font-semibold tracking-[0.32em] uppercase">
              Platform Links
            </p>
            {feed.actions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className={`${homeCtaBaseClasses} ${actionClasses[action.variant]} w-full sm:w-auto`}
              >
                {action.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {feed.posts.map((post) => (
            <article
              key={post.id}
              className={`premium-shimmer group relative overflow-hidden border border-white/10 bg-[linear-gradient(180deg,rgba(24,24,24,0.84),rgba(10,10,10,0.95))] p-5 shadow-[0_28px_78px_rgba(0,0,0,0.26)] backdrop-blur-md ${homeInteractiveCardClasses}`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${accentClasses[post.accent]}`}
                aria-hidden
              />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <div className="relative">
                <div className="mb-7 flex items-start justify-between gap-4">
                  <div>
                    <p className={homeSectionMetaClasses}>
                      <span className={homeEyebrowAccentClasses} />
                      {post.platform}
                    </p>
                    <p className="text-street-white mt-2 text-sm font-semibold tracking-[0.22em] uppercase">
                      {post.format}
                    </p>
                  </div>
                  <span className="text-concrete-200 inline-flex border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold tracking-[0.2em] uppercase shadow-[0_10px_24px_rgba(0,0,0,0.14)]">
                    Live
                  </span>
                </div>

                <div
                  className={`border-concrete-800 relative mb-6 aspect-[4/5] overflow-hidden rounded-[1.45rem] border shadow-[0_18px_44px_rgba(0,0,0,0.16)] ${homeMediaFrameClasses}`}
                >
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    fill
                    sizes="(min-width: 1280px) 18rem, (min-width: 768px) 40vw, 100vw"
                    className="object-cover object-center transition-[transform,filter] duration-500 group-hover:scale-[1.03] group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_24%),linear-gradient(180deg,rgba(8,8,8,0.04),rgba(8,8,8,0.16)_32%,rgba(8,8,8,0.82)_100%)]" />
                  <div className="absolute inset-3 border border-white/10" />
                  <div className="relative flex h-full flex-col justify-between p-4">
                    <p className="text-concrete-300 text-xs tracking-[0.25em] uppercase">
                      @{post.platform.toLowerCase()} / demo
                    </p>
                    <div>
                      <h3 className="font-bebas text-street-white text-[2.35rem] leading-[0.88] uppercase md:text-[2.65rem]">
                        {post.title}
                      </h3>
                      <p className="text-concrete-300 mt-3 text-sm leading-relaxed">
                        {post.caption}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className={`${homeMetricTileClasses} p-3`}>
                    <p className="text-concrete-500 text-[11px] tracking-[0.25em] uppercase">
                      {post.metrics.primaryLabel}
                    </p>
                    <p className="font-bebas text-street-white mt-2 text-3xl uppercase">
                      {post.metrics.primaryValue}
                    </p>
                  </div>
                  <div className={`${homeMetricTileClasses} p-3`}>
                    <p className="text-concrete-500 text-[11px] tracking-[0.25em] uppercase">
                      {post.metrics.secondaryLabel}
                    </p>
                    <p className="font-bebas text-street-white mt-2 text-3xl uppercase">
                      {post.metrics.secondaryValue}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </RevealInView>
    </section>
  );
}
