"use client";

import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { useState, useEffect, useRef } from "react";

/* ─── Glitch Text ─── */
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
            className="pointer-events-none absolute inset-0"
            style={{
              color: "rgba(227,30,36,0.7)",
              transform: "translate(-3px, 1px)",
              clipPath: "polygon(0 20%, 100% 20%, 100% 45%, 0 45%)",
            }}
          >
            {text}
          </span>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              color: "rgba(255,198,0,0.7)",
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

/* ─── Animated Counter ─── */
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
          let current = 0;
          const timer = setInterval(() => {
            current += target / steps;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else setCount(Math.floor(current));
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

/* ─── Social Icon ─── */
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
      className="group"
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 40,
        height: 40,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.08)",
        transition: "border-color 0.3s, transform 0.3s",
        flexShrink: 0,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.borderColor = "#E31E24";
        (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.08)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.08)";
        (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)";
      }}
    >
      <span
        className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100"
        style={{ background: "#E31E24" }}
      />
      <span className="relative z-10 text-[#515151] transition-colors duration-300 group-hover:text-white">
        {children}
      </span>
    </a>
  );
}

/* ─── Responsive hook ─── */
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isDesktop;
}

/* ─── Footer ─── */
export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);
  const isDesktopRaw = useIsDesktop();
  const isDesktop = isDesktopRaw === true;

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
    <footer
      style={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#080808",
        marginTop: "auto",
      }}
    >
      {/* Grid background */}
      <div
        aria-hidden
        style={{
          pointerEvents: "none",
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(227,30,36,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(227,30,36,0.035) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* ── STATS BAR ── */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "2rem 1.5rem" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isDesktop ? "repeat(4, 1fr)" : "repeat(2, 1fr)",
              gap: "1rem",
            }}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                style={{
                  position: "relative",
                  padding: "1.25rem",
                  textAlign: "center",
                  border: "1px solid rgba(255,255,255,0.06)",
                  cursor: "default",
                  transition: "border-color 0.4s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = "rgba(227,30,36,0.35)";
                  (el.querySelector(".stat-glow") as HTMLElement).style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = "rgba(255,255,255,0.06)";
                  (el.querySelector(".stat-glow") as HTMLElement).style.opacity = "0";
                }}
              >
                <div
                  className="stat-glow"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "radial-gradient(ellipse at center, rgba(227,30,36,0.07) 0%, transparent 70%)",
                    opacity: 0,
                    transition: "opacity 0.4s",
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    fontFamily: "var(--font-bebas), Impact, sans-serif",
                    fontSize: "2.5rem",
                    color: "#E31E24",
                    lineHeight: 1,
                    position: "relative",
                  }}
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div
                  style={{
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "#515151",
                    marginTop: "0.3rem",
                    position: "relative",
                  }}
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
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "5rem 1.5rem" }}>
          <div style={{ maxWidth: 640, margin: "0 auto" }}>
            <div
              style={{
                position: "relative",
                padding: isDesktop ? "3.5rem" : "2.5rem 1.75rem",
                textAlign: "center",
                background:
                  "linear-gradient(135deg, rgba(227,30,36,0.07) 0%, rgba(0,0,0,0) 55%, rgba(227,30,36,0.04) 100%)",
                border: "1px solid rgba(227,30,36,0.18)",
              }}
            >
              {/* Corner accents */}
              {(
                [
                  {
                    top: -1,
                    left: -1,
                    borderTop: "2px solid #E31E24",
                    borderLeft: "2px solid #E31E24",
                  },
                  {
                    top: -1,
                    right: -1,
                    borderTop: "2px solid #E31E24",
                    borderRight: "2px solid #E31E24",
                  },
                  {
                    bottom: -1,
                    left: -1,
                    borderBottom: "2px solid #E31E24",
                    borderLeft: "2px solid #E31E24",
                  },
                  {
                    bottom: -1,
                    right: -1,
                    borderBottom: "2px solid #E31E24",
                    borderRight: "2px solid #E31E24",
                  },
                ] as React.CSSProperties[]
              ).map((s, i) => (
                <div
                  key={i}
                  aria-hidden
                  style={{ position: "absolute", width: 20, height: 20, ...s }}
                />
              ))}

              {/* Badge */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.2rem 0.75rem",
                  background: "rgba(255,198,0,0.07)",
                  border: "1px solid rgba(255,198,0,0.18)",
                  marginBottom: "1rem",
                }}
              >
                <Zap size={11} style={{ color: "#FFC600" }} />
                <span
                  style={{
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    color: "#FFC600",
                  }}
                >
                  Exklusiv
                </span>
                <Zap size={11} style={{ color: "#FFC600" }} />
              </div>

              <h3
                style={{
                  fontFamily: "var(--font-bebas), Impact, sans-serif",
                  fontSize: isDesktop ? "3.5rem" : "2.75rem",
                  color: "#fff",
                  textTransform: "uppercase",
                  lineHeight: 1,
                  marginBottom: "0.75rem",
                }}
              >
                <GlitchText text="Stay Connected" />
              </h3>

              <p
                style={{
                  fontSize: "0.875rem",
                  color: "#666",
                  lineHeight: 1.7,
                  marginBottom: "2rem",
                }}
              >
                Melde dich an und erhalte{" "}
                <span style={{ color: "#E31E24", fontWeight: 600 }}>10% Rabatt</span> auf deine
                erste Bestellung!
              </p>

              {submitted ? (
                <div
                  style={{ display: "flex", alignItems: "center", gap: "1rem", color: "#FFC600" }}
                >
                  <div style={{ flex: 1, height: 1, background: "rgba(255,198,0,0.25)" }} />
                  <span
                    style={{
                      fontFamily: "var(--font-bebas), Impact, sans-serif",
                      fontSize: "1.5rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    Danke! Du bist dabei.
                  </span>
                  <div style={{ flex: 1, height: 1, background: "rgba(255,198,0,0.25)" }} />
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{ display: "flex", maxWidth: 440, margin: "0 auto" }}
                >
                  <div style={{ flex: 1, position: "relative" }}>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      placeholder="deine@email.com"
                      required
                      style={{
                        width: "100%",
                        padding: "0.875rem 1.25rem",
                        fontSize: "0.8125rem",
                        color: "#fff",
                        background: "rgba(20,20,20,0.95)",
                        border: `1px solid ${focused ? "rgba(227,30,36,0.45)" : "rgba(255,255,255,0.08)"}`,
                        borderRight: "none",
                        outline: "none",
                        transition: "border-color 0.3s",
                        boxSizing: "border-box",
                      }}
                    />
                    {focused && (
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: 2,
                          background: "#E31E24",
                          animation: "pulse 2s infinite",
                        }}
                      />
                    )}
                  </div>
                  <button
                    type="submit"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      padding: "0.875rem 1.5rem",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#fff",
                      background: "#E31E24",
                      border: "1px solid #E31E24",
                      cursor: "pointer",
                      transition: "background 0.25s, color 0.25s",
                      flexShrink: 0,
                    }}
                    onMouseEnter={(e) => {
                      const b = e.currentTarget;
                      b.style.background = "transparent";
                      b.style.color = "#E31E24";
                    }}
                    onMouseLeave={(e) => {
                      const b = e.currentTarget;
                      b.style.background = "#E31E24";
                      b.style.color = "#fff";
                    }}
                  >
                    Anmelden <ArrowRight size={12} />
                  </button>
                </form>
              )}

              <p style={{ marginTop: "1.25rem", fontSize: "0.7rem", color: "#383838" }}>
                Kein Spam. Jederzeit abmeldbar. Datenschutz garantiert.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN LINKS ── */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "4rem 1.5rem" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "2fr 1fr 1fr" : "1fr",
            gap: isDesktop ? "4rem" : "2.5rem",
            alignItems: "start",
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ marginBottom: "1.5rem" }}>
              <h2
                style={{
                  fontFamily: "var(--font-bebas), Impact, sans-serif",
                  fontSize: "3rem",
                  lineHeight: 1,
                  margin: 0,
                }}
              >
                <GlitchText text="STREETSHOP" className="text-street-red" />
                <span style={{ color: "#383838" }}>.AT</span>
              </h2>
              <div
                style={{
                  marginTop: "0.625rem",
                  height: 1,
                  width: 72,
                  background: "linear-gradient(90deg, #E31E24, transparent)",
                }}
              />
            </div>

            <p
              style={{
                fontSize: "0.8125rem",
                lineHeight: 1.8,
                color: "#4a4a4a",
                maxWidth: 280,
                marginBottom: "2rem",
              }}
            >
              Official Streetwear Shop von{" "}
              <span style={{ color: "#e0e0e0", fontWeight: 500 }}>King Orgasmus</span>. Authentische
              Street Culture aus Österreich — für die Straße, von der Straße.
            </p>

            <div style={{ display: "flex", gap: "0.5rem" }}>
              <SocialIcon href="https://instagram.com" label="Instagram">
                <svg
                  width="14"
                  height="14"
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
                  width="14"
                  height="14"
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
                  width="14"
                  height="14"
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
                  width="14"
                  height="14"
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

          {/* Shop links */}
          <div>
            <h3
              style={{
                fontFamily: "var(--font-bebas), Impact, sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#3a3a3a",
                marginBottom: "1.5rem",
                paddingBottom: "0.75rem",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              Shop
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              {footerLinks.shop.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="group"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.625rem",
                    fontSize: "0.8125rem",
                    color: "#4a4a4a",
                    textDecoration: "none",
                    transition: "color 0.25s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color = "#e0e0e0")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color = "#4a4a4a")
                  }
                >
                  <span
                    className="block h-px w-0 transition-all duration-300 group-hover:w-4"
                    style={{ background: "#E31E24", flexShrink: 0, height: 1 }}
                  />
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation links */}
          <div>
            <h3
              style={{
                fontFamily: "var(--font-bebas), Impact, sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#3a3a3a",
                marginBottom: "1.5rem",
                paddingBottom: "0.75rem",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              Navigation
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              {footerLinks.navigation.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="group"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.625rem",
                    fontSize: "0.8125rem",
                    color: "#4a4a4a",
                    textDecoration: "none",
                    transition: "color 0.25s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color = "#e0e0e0")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color = "#4a4a4a")
                  }
                >
                  <span
                    className="block h-px w-0 transition-all duration-300 group-hover:w-4"
                    style={{ background: "#E31E24", flexShrink: 0, height: 1 }}
                  />
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── COPYRIGHT ── */}
      <div style={{ position: "relative", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 1,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(227,30,36,0.35) 50%, transparent 100%)",
          }}
        />
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "1.25rem 1.5rem" }}>
          <div
            style={{
              display: "flex",
              flexDirection: isDesktop ? "row" : "column",
              alignItems: isDesktop ? "center" : "flex-start",
              justifyContent: "space-between",
              gap: "0.5rem",
            }}
          >
            <p style={{ fontSize: "0.7rem", color: "#2e2e2e", margin: 0 }}>
              © {new Date().getFullYear()} <span style={{ color: "#404040" }}>Streetshop.at</span>.{" "}
              Alle Rechte vorbehalten.
            </p>
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.7rem" }}
            >
              <span style={{ color: "#2e2e2e" }}>Powered by</span>
              <span style={{ color: "#404040", fontWeight: 700, letterSpacing: "0.1em" }}>
                NEXT.JS
              </span>
              <span style={{ color: "#2e2e2e" }}>·</span>
              <span
                style={{
                  color: "#E31E24",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textShadow: "0 0 10px rgba(227,30,36,0.35)",
                }}
              >
                BUILT DIFFERENT
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
