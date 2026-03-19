"use client";

import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { useState, useEffect, useRef } from "react";

function GlitchText({ text, className = "" }: { text: string; className?: string }) {
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    const schedule = () => {
      const id = setTimeout(
        () => {
          setGlitching(true);
          setTimeout(() => {
            setGlitching(false);
            schedule();
          }, 280);
        },
        4000 + Math.random() * 4000
      );
      return id;
    };
    const id = schedule();
    return () => clearTimeout(id);
  }, []);

  return (
    <span className={`relative inline-block ${className}`}>
      <span className={glitching ? "animate-glitch" : ""}>{text}</span>
      {glitching && (
        <>
          <span
            aria-hidden
            className="text-street-red/70 pointer-events-none absolute inset-0"
            style={{
              transform: "translate(-3px, 1px)",
              clipPath: "polygon(0 20%, 100% 20%, 100% 45%, 0 45%)",
            }}
          >
            {text}
          </span>
          <span
            aria-hidden
            className="text-street-yellow/70 pointer-events-none absolute inset-0"
            style={{
              transform: "translate(3px, -1px)",
              clipPath: "polygon(0 55%, 100% 55%, 100% 80%, 0 80%)",
            }}
          >
            {text}
          </span>
        </>
      )}
    </span>
  );
}

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, 1800 / steps);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

function SocialIcon({
  href,
  children,
  label,
}: {
  href: string;
  children: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="group hover:border-street-red relative flex h-10 w-10 items-center justify-center overflow-hidden border border-white/10 transition-all duration-300 hover:scale-105"
    >
      <span className="bg-street-red absolute inset-0 origin-bottom scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100" />
      <span className="text-concrete-500 relative z-10 transition-colors duration-300 group-hover:text-white">
        {children}
      </span>
    </a>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);

  const footerLinks = {
    shop: [
      { name: "Alle Produkte", href: "/produkte" },
      { name: "Neuheiten", href: "/produkte?sort=newest" },
      { name: "Sale", href: "/produkte?onSale=true" },
      { name: "Warenkorb", href: "/cart" },
    ],
    navigation: [
      { name: "Featured Merch", href: "/#featured-merch" },
      { name: "Shows", href: "/#upcoming-shows" },
      { name: "Release", href: "/#featured-release" },
      { name: "Legacy", href: "/#artist-legacy" },
    ],
  };

  const stats = [
    { label: "Fans Weltweit", value: 50000, suffix: "+" },
    { label: "Produkte", value: 120, suffix: "+" },
    { label: "Shows", value: 300, suffix: "+" },
    { label: "Jahre", value: 15, suffix: "" },
  ];

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  }

  return (
    <footer className="relative mt-auto overflow-hidden" style={{ backgroundColor: "#080808" }}>
      {/* Background grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(227,30,36,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(227,30,36,0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* ── STATS BAR ── */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="container mx-auto px-6 py-8">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1.5rem",
            }}
            className="max-md:grid-cols-2"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group relative cursor-default p-5 text-center transition-all duration-500"
                style={{ border: "1px solid rgba(255,255,255,0.06)" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.borderColor = "rgba(227,30,36,0.4)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.06)")
                }
              >
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(227,30,36,0.06) 0%, transparent 70%)",
                  }}
                />
                <div
                  className="font-bebas relative text-4xl tabular-nums"
                  style={{ color: "#E31E24" }}
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div
                  className="relative mt-1 text-xs font-medium tracking-[0.25em] uppercase"
                  style={{ color: "#515151" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── NEWSLETTER ── */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="container mx-auto px-6 py-20">
          <div className="mx-auto max-w-2xl">
            {/* Frame */}
            <div
              className="relative p-10 text-center md:p-14"
              style={{
                background:
                  "linear-gradient(135deg, rgba(227,30,36,0.08) 0%, rgba(0,0,0,0) 50%, rgba(227,30,36,0.04) 100%)",
                border: "1px solid rgba(227,30,36,0.2)",
              }}
            >
              {/* Corner ticks */}
              {[
                "top-0 left-0 border-t-2 border-l-2",
                "top-0 right-0 border-t-2 border-r-2",
                "bottom-0 left-0 border-b-2 border-l-2",
                "bottom-0 right-0 border-b-2 border-r-2",
              ].map((c, i) => (
                <div key={i} className={`border-street-red absolute h-5 w-5 ${c}`} />
              ))}

              {/* Badge */}
              <div
                className="mb-4 inline-flex items-center gap-2 rounded-none px-3 py-1"
                style={{
                  background: "rgba(255,198,0,0.08)",
                  border: "1px solid rgba(255,198,0,0.2)",
                }}
              >
                <Zap size={12} style={{ color: "#FFC600" }} />
                <span
                  className="text-[10px] font-bold tracking-[0.35em] uppercase"
                  style={{ color: "#FFC600" }}
                >
                  Exklusiv
                </span>
                <Zap size={12} style={{ color: "#FFC600" }} />
              </div>

              <h3 className="font-bebas mb-3 text-5xl text-white uppercase">
                <GlitchText text="Stay Connected" />
              </h3>

              <p className="mb-8 text-sm leading-relaxed" style={{ color: "#818181" }}>
                Melde dich für unseren Newsletter an und erhalte{" "}
                <span className="font-semibold" style={{ color: "#E31E24" }}>
                  10% Rabatt
                </span>{" "}
                auf deine erste Bestellung!
              </p>

              {submitted ? (
                <div
                  className="flex items-center justify-center gap-4"
                  style={{ color: "#FFC600" }}
                >
                  <div className="h-px flex-1" style={{ background: "rgba(255,198,0,0.3)" }} />
                  <span className="font-bebas text-2xl tracking-widest uppercase">
                    Danke! Du bist dabei.
                  </span>
                  <div className="h-px flex-1" style={{ background: "rgba(255,198,0,0.3)" }} />
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mx-auto flex max-w-md">
                  <div className="relative flex-1">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      placeholder="deine@email.com"
                      required
                      className="w-full px-5 py-4 text-sm text-white placeholder-[#434343] transition-all duration-300 outline-none"
                      style={{
                        background: "rgba(26,26,26,0.9)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRight: "none",
                        borderColor: focused ? "rgba(227,30,36,0.5)" : "rgba(255,255,255,0.08)",
                      }}
                    />
                    {focused && (
                      <div
                        className="absolute bottom-0 left-0 h-[2px] w-full animate-pulse"
                        style={{ background: "#E31E24" }}
                      />
                    )}
                  </div>
                  <button
                    type="submit"
                    className="group relative flex items-center gap-2 overflow-hidden px-7 py-4 text-xs font-bold tracking-[0.15em] text-white uppercase transition-all duration-300"
                    style={{ background: "#E31E24", border: "1px solid #E31E24" }}
                    onMouseEnter={(e) => {
                      const b = e.currentTarget as HTMLButtonElement;
                      b.style.background = "transparent";
                      b.style.color = "#E31E24";
                    }}
                    onMouseLeave={(e) => {
                      const b = e.currentTarget as HTMLButtonElement;
                      b.style.background = "#E31E24";
                      b.style.color = "#fff";
                    }}
                  >
                    Anmelden
                    <ArrowRight
                      size={13}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                </form>
              )}

              <p className="mt-5 text-[11px]" style={{ color: "#434343" }}>
                Kein Spam. Jederzeit abmeldbar. Datenschutz garantiert.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN LINKS ── */}
      <div className="container mx-auto px-6 py-16">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
          }}
          className="md:footer-grid"
        >
          {/* Brand */}
          <div>
            <div className="mb-5">
              <h2 className="font-bebas text-5xl leading-none">
                <GlitchText text="STREETSHOP" className="text-street-red" />
                <span style={{ color: "#434343" }}>.AT</span>
              </h2>
              <div
                className="mt-3 h-[1px] w-20"
                style={{ background: "linear-gradient(90deg, #E31E24, transparent)" }}
              />
            </div>

            <p className="mb-8 max-w-[280px] text-sm leading-loose" style={{ color: "#515151" }}>
              Official Streetwear Shop von{" "}
              <span className="font-semibold text-white">King Orgasmus</span>. Authentische Street
              Culture aus Österreich — für die Straße, von der Straße.
            </p>

            <div className="flex gap-2">
              <SocialIcon href="https://instagram.com" label="Instagram">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </SocialIcon>
              <SocialIcon href="https://facebook.com" label="Facebook">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="https://youtube.com" label="YouTube">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="mailto:info@streetshop.at" label="E-Mail">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3
              className="font-bebas mb-6 text-sm tracking-[0.3em] uppercase"
              style={{ color: "#515151" }}
            >
              Shop
            </h3>
            <ul className="space-y-4">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-3 text-sm transition-all duration-300 hover:text-white"
                    style={{ color: "#515151" }}
                  >
                    <span
                      className="block h-px w-0 transition-all duration-300 group-hover:w-5"
                      style={{ background: "#E31E24" }}
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3
              className="font-bebas mb-6 text-sm tracking-[0.3em] uppercase"
              style={{ color: "#515151" }}
            >
              Navigation
            </h3>
            <ul className="space-y-4">
              {footerLinks.navigation.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-3 text-sm transition-all duration-300 hover:text-white"
                    style={{ color: "#515151" }}
                  >
                    <span
                      className="block h-px w-0 transition-all duration-300 group-hover:w-5"
                      style={{ background: "#E31E24" }}
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── COPYRIGHT ── */}
      <div className="relative" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        {/* Gradient accent */}
        <div
          aria-hidden
          className="absolute top-0 left-0 h-px w-full"
          style={{
            background: "linear-gradient(90deg, transparent 0%, #E31E24 50%, transparent 100%)",
            opacity: 0.3,
          }}
        />
        <div className="container mx-auto px-6 py-5">
          <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
            <p className="text-xs" style={{ color: "#383838" }}>
              © {new Date().getFullYear()} <span style={{ color: "#515151" }}>Streetshop.at</span>.
              Alle Rechte vorbehalten.
            </p>
            <div className="flex items-center gap-2 text-xs">
              <span style={{ color: "#383838" }}>Powered by</span>
              <span className="font-bold tracking-widest" style={{ color: "#515151" }}>
                NEXT.JS
              </span>
              <span style={{ color: "#383838" }}>·</span>
              <span
                className="font-bold tracking-widest"
                style={{ color: "#E31E24", textShadow: "0 0 12px rgba(227,30,36,0.4)" }}
              >
                BUILT DIFFERENT
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .md\\:footer-grid {
            grid-template-columns: 2fr 1fr 1fr !important;
          }
          .max-md\\:grid-cols-2 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </footer>
  );
}
