import type { HomepageFooterData } from "@/data/homepageFooter";

interface HomeDemoFooterProps {
  footer: HomepageFooterData;
}

export default function HomeDemoFooter({ footer }: HomeDemoFooterProps) {
  return (
    <footer className="bg-street-black relative overflow-hidden border-t border-white/6 px-4 py-10 md:px-6 md:py-12">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(12,12,12,0.98),_rgba(7,7,7,1)),radial-gradient(circle_at_top,_rgba(255,255,255,0.04),_transparent_26%),radial-gradient(circle_at_bottom_right,_rgba(227,30,36,0.08),_transparent_32%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />

      <div className="relative container mx-auto">
        <div className="border-concrete-800 bg-concrete-950/42 flex flex-col gap-8 border px-6 py-7 shadow-[0_28px_78px_rgba(0,0,0,0.22)] backdrop-blur-sm md:flex-row md:items-end md:justify-between md:px-8">
          <div className="max-w-2xl">
            <p className="text-concrete-500 text-[11px] font-semibold tracking-[0.34em] uppercase">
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
            <nav aria-label="Artist social links" className="flex flex-wrap gap-3">
              {footer.socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="border-concrete-800 text-concrete-300 hover:text-street-white bg-street-black/54 inline-flex min-w-[120px] items-center justify-center border px-4 py-3 text-[11px] font-semibold tracking-[0.28em] uppercase transition-[border-color,color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/18 hover:bg-white/5"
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
