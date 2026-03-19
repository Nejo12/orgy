import type { HomepageFooterData } from "@/data/homepageFooter";
import {
  homeCtaBaseClasses,
  homeCtaClasses,
  homeEyebrowAccentClasses,
  homeEyebrowClasses,
  homeSectionPanelClasses,
  homeSoftHoverClasses,
} from "./styles";

interface HomeDemoFooterProps {
  footer: HomepageFooterData;
}

export default function HomeDemoFooter({ footer }: HomeDemoFooterProps) {
  return (
    <footer className="bg-street-black relative overflow-hidden border-t border-white/[0.07] px-4 py-14 md:px-6 md:py-16">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(12,12,12,0.98),_rgba(7,7,7,1)),radial-gradient(circle_at_top,_rgba(255,255,255,0.04),_transparent_26%),radial-gradient(circle_at_bottom_right,_rgba(227,30,36,0.08),_transparent_32%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />

      <div className="relative container mx-auto">
        <div
          className={`${homeSectionPanelClasses} ${homeSoftHoverClasses} flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:px-8`}
        >
          <div className="max-w-2xl">
            <p className={homeEyebrowClasses}>
              <span className={homeEyebrowAccentClasses} />
              Artist Platform
            </p>
            <p className="text-street-white font-bebas mt-3 text-3xl uppercase md:text-4xl">
              {footer.artistName}
            </p>
            <p className="text-concrete-300 mt-3 max-w-xl text-sm leading-relaxed md:text-base">
              {footer.brandLine}
            </p>
          </div>

          <div className="flex flex-col gap-5 md:items-end">
            <nav aria-label="Artist social links" className="flex flex-wrap gap-3 md:justify-end">
              {footer.socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`${homeCtaBaseClasses} ${homeCtaClasses.secondary} w-full px-4 py-3 font-semibold sm:w-auto sm:min-w-[120px]`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <p className="text-concrete-500 text-sm md:text-right">{footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
