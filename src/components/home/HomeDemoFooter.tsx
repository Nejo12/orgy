import type { HomepageFooterData } from "@/data/homepageFooter";

interface HomeDemoFooterProps {
  footer: HomepageFooterData;
}

export default function HomeDemoFooter({ footer }: HomeDemoFooterProps) {
  return (
    <footer className="bg-street-black relative overflow-hidden border-t border-white/6 px-4 py-8 md:px-6 md:py-10">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(12,12,12,0.96),_rgba(8,8,8,1)),radial-gradient(circle_at_top,_rgba(255,255,255,0.04),_transparent_26%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />

      <div className="relative container mx-auto flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="text-street-white font-bebas text-3xl uppercase md:text-4xl">
            {footer.artistName}
          </p>
          <p className="text-concrete-400 mt-3 text-sm tracking-[0.24em] uppercase">
            Artist platform demo footer
          </p>
        </div>

        <div className="flex flex-col gap-5 md:items-end">
          <div className="flex flex-wrap gap-3">
            {footer.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="border-concrete-800 text-concrete-300 hover:text-street-white bg-concrete-950/62 inline-flex min-w-[124px] items-center justify-center border px-4 py-3.5 text-[11px] font-semibold tracking-[0.28em] uppercase transition-[border-color,color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/18 hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </div>

          <p className="text-concrete-500 text-sm md:text-right">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
