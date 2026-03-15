import Image from "next/image";
import Link from "next/link";
import type { SocialAction, SocialFeedSectionData, SocialPost } from "@/data/socialFeed";
import RevealInView from "./RevealInView";

interface SocialStripSectionProps {
  feed: SocialFeedSectionData;
}

const actionClasses: Record<SocialAction["variant"], string> = {
  primary:
    "border-street-red/90 bg-street-red text-street-white hover:bg-street-red/90 shadow-[0_18px_42px_rgba(227,30,36,0.24)] border",
  secondary:
    "bg-street-yellow text-street-black hover:bg-street-yellow/90 shadow-[0_16px_36px_rgba(255,198,0,0.18)]",
  ghost:
    "border-concrete-700 text-street-white hover:border-white/20 hover:bg-white/5 border bg-street-black/30",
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
      className="bg-street-black relative scroll-mt-28 border-t border-white/6 py-16 md:py-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.05),_transparent_25%),linear-gradient(180deg,_rgba(20,20,20,0.94),_rgba(10,10,10,1))]" />

      <RevealInView className="relative container mx-auto px-4" delay={0.06}>
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-street-red mb-3 text-sm font-semibold tracking-[0.35em] uppercase">
              {feed.sectionLabel}
            </p>
            <h2
              id="social-strip-heading"
              className="font-bebas text-street-white text-5xl leading-[0.88] uppercase md:text-[4.8rem]"
            >
              {feed.heading}
            </h2>
            <p className="text-concrete-300 mt-4 text-lg leading-relaxed">{feed.supportingCopy}</p>
          </div>

          <div className="border-concrete-800 bg-concrete-950/66 flex flex-col gap-4 border px-5 py-5 shadow-[0_24px_70px_rgba(0,0,0,0.2)] backdrop-blur-sm md:max-w-md md:items-end">
            <p className="text-concrete-500 self-start text-[11px] font-semibold tracking-[0.32em] uppercase">
              Platform Links
            </p>
            {feed.actions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className={`${actionClasses[action.variant]} inline-flex min-w-[188px] items-center justify-center px-6 py-4 text-[11px] font-bold tracking-[0.28em] uppercase transition-[background-color,border-color,color,transform,box-shadow] duration-300 hover:-translate-y-0.5`}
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
              className="border-concrete-800 bg-concrete-900/78 group relative overflow-hidden border p-5 shadow-[0_28px_70px_rgba(0,0,0,0.24)] backdrop-blur-sm transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_38px_96px_rgba(0,0,0,0.32)]"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${accentClasses[post.accent]}`}
                aria-hidden
              />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <div className="relative">
                <div className="mb-7 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-concrete-500 text-xs font-semibold tracking-[0.35em] uppercase">
                      {post.platform}
                    </p>
                    <p className="text-street-white mt-2 text-sm font-semibold tracking-[0.22em] uppercase">
                      {post.format}
                    </p>
                  </div>
                  <span className="border-concrete-700 text-concrete-300 inline-flex border px-2 py-1 text-[11px] font-semibold tracking-[0.2em] uppercase">
                    Live
                  </span>
                </div>

                <div className="border-concrete-800 relative mb-6 aspect-[4/5] overflow-hidden border shadow-[0_18px_44px_rgba(0,0,0,0.16)]">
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
                      <h3 className="font-bebas text-street-white text-[2.45rem] leading-[0.9] uppercase">
                        {post.title}
                      </h3>
                      <p className="text-concrete-300 mt-3 text-sm leading-relaxed">
                        {post.caption}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="border-concrete-800 bg-street-black/52 border p-3">
                    <p className="text-concrete-500 text-[11px] tracking-[0.25em] uppercase">
                      {post.metrics.primaryLabel}
                    </p>
                    <p className="font-bebas text-street-white mt-2 text-3xl uppercase">
                      {post.metrics.primaryValue}
                    </p>
                  </div>
                  <div className="border-concrete-800 bg-street-black/52 border p-3">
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
