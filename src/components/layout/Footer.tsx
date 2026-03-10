import Link from "next/link";
import { Instagram, Facebook, Youtube, Mail } from "lucide-react";

export default function Footer() {
  const footerLinks = {
    shop: [
      { name: "Alle Produkte", href: "/produkte" },
      { name: "Neuheiten", href: "/produkte?sort=newest" },
      { name: "Sale", href: "/produkte?sale=true" },
      { name: "Größentabelle", href: "/groessentabelle" },
    ],
    hilfe: [
      { name: "FAQ", href: "/faq" },
      { name: "Versand & Lieferung", href: "/versand" },
      { name: "Rückgabe & Umtausch", href: "/rueckgabe" },
      { name: "Kontakt", href: "/kontakt" },
    ],
    rechtliches: [
      { name: "Impressum", href: "/impressum" },
      { name: "Datenschutz", href: "/datenschutz" },
      { name: "AGB", href: "/agb" },
      { name: "Widerrufsrecht", href: "/widerrufsrecht" },
    ],
  };

  return (
    <footer className="bg-concrete-900 border-concrete-800 mt-auto border-t">
      {/* Newsletter Section */}
      <div className="bg-street-red py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="font-bebas text-street-white mb-4 text-4xl uppercase">Stay Connected</h3>
            <p className="text-street-white/90 mb-6">
              Melde dich für unseren Newsletter an und erhalte 10% Rabatt auf deine erste
              Bestellung!
            </p>
            <form className="mx-auto flex max-w-md gap-2">
              <input
                type="email"
                placeholder="Deine E-Mail-Adresse"
                className="text-street-black flex-1 bg-white px-4 py-3 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-street-black text-street-white hover:bg-street-yellow hover:text-street-black px-6 py-3 font-bold uppercase transition-colors"
              >
                Anmelden
              </button>
            </form>
            <p className="text-street-white/70 mt-3 text-xs">
              Mit der Anmeldung stimmst du unserer Datenschutzerklärung zu.
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <h2 className="font-bebas text-street-red mb-4 text-3xl">STREETSHOP.AT</h2>
            <p className="text-concrete-400 mb-4 text-sm">
              Official Streetwear Shop von King Orgasmus. Authentische Street Culture aus
              Österreich.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-concrete-400 hover:text-street-red transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-concrete-400 hover:text-street-red transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-concrete-400 hover:text-street-red transition-colors"
              >
                <Youtube size={20} />
              </a>
              <a
                href="mailto:info@streetshop.at"
                className="text-concrete-400 hover:text-street-red transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-bebas text-street-white mb-4 text-xl uppercase">Shop</h3>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-concrete-400 hover:text-street-red text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <h3 className="font-bebas text-street-white mb-4 text-xl uppercase">Hilfe</h3>
            <ul className="space-y-2">
              {footerLinks.hilfe.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-concrete-400 hover:text-street-red text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-bebas text-street-white mb-4 text-xl uppercase">Rechtliches</h3>
            <ul className="space-y-2">
              {footerLinks.rechtliches.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-concrete-400 hover:text-street-red text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-concrete-800 border-t py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-concrete-500 text-sm">
              © {new Date().getFullYear()} Streetshop.at. Alle Rechte vorbehalten.
            </p>
            <p className="text-concrete-500 text-sm">Powered by Next.js | Designed with 🔥</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
