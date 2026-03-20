"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";
import { ArrowRight, ShoppingBag } from "lucide-react";
import type { FeaturedMerchProduct, FeaturedMerchSectionData } from "@/data/featuredMerch";
import { formatPrice } from "@/lib/utils/format";

interface FeaturedMerchSectionProps {
  merch: FeaturedMerchSectionData;
}

const E = [0.22, 1, 0.36, 1] as const;

const accentGlow: Record<FeaturedMerchProduct["accent"], string> = {
  red: "rgba(227,30,36,0.16)",
  yellow: "rgba(255,198,0,0.12)",
  white: "rgba(255,255,255,0.08)",
};

const accentColor: Record<FeaturedMerchProduct["accent"], string> = {
  red: "#E31E24",
  yellow: "#FFC600",
  white: "rgba(255,255,255,0.65)",
};

const ctaBg: Record<FeaturedMerchProduct["accent"], string> = {
  red: "linear-gradient(180deg, #EF2B31, #C4151C)",
  yellow: "linear-gradient(180deg, #FFD147, #ECAE08)",
  white: "rgba(255,255,255,0.08)",
};

const ctaColor: Record<FeaturedMerchProduct["accent"], string> = {
  red: "#fff",
  yellow: "#0a0a0a",
  white: "#fff",
};

const ctaBorder: Record<FeaturedMerchProduct["accent"], string> = {
  red: "1px solid rgba(227,30,36,0.6)",
  yellow: "1px solid rgba(255,198,0,0.45)",
  white: "1px solid rgba(255,255,255,0.12)",
};

const ctaShadow: Record<FeaturedMerchProduct["accent"], string> = {
  red: "0 12px 32px rgba(227,30,36,0.26)",
  yellow: "0 12px 32px rgba(255,198,0,0.18)",
  white: "none",
};

/* ── Lead card: horizontal split — image left, info right ── */
function LeadCard({ product }: { product: FeaturedMerchProduct }) {
  const prefersReducedMotion = useReducedMotion();
  const glow = accentGlow[product.accent];
  const accent = accentColor[product.accent];

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease: E }}
      style={{
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, rgba(20,20,20,0.92), rgba(8,8,8,0.98))",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 24px 80px rgba(0,0,0,0.35)",
        display: "grid",
        gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 1.1fr)",
        transition: "border-color 0.4s, box-shadow 0.4s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(255,255,255,0.14)";
        el.style.boxShadow = `0 36px 100px rgba(0,0,0,0.42), 0 0 60px ${glow}`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(255,255,255,0.08)";
        el.style.boxShadow = "0 24px 80px rgba(0,0,0,0.35)";
      }}
    >
      {/* Accent wash */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 0% 50%, ${glow}, transparent 55%)`,
          pointerEvents: "none",
        }}
      />
      {/* Top line */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: `linear-gradient(90deg, ${accent}55, transparent 60%)`,
        }}
      />

      {/* LEFT — image */}
      <div
        style={{
          position: "relative",
          background: "rgba(6,6,6,0.6)",
          borderRight: "1px solid rgba(255,255,255,0.06)",
          aspectRatio: "3 / 4",
          overflow: "hidden",
        }}
        className="group"
      >
        <Image
          src={product.artwork.src}
          alt={product.artwork.alt}
          fill
          sizes="(min-width: 1024px) 30vw, 50vw"
          className="object-contain object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          style={{ padding: "2rem" }}
        />
        {/* Corner brackets */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "1rem",
            left: "1rem",
            width: 16,
            height: 16,
            borderTop: `1.5px solid ${accent}`,
            borderLeft: `1.5px solid ${accent}`,
          }}
        />
        <div
          aria-hidden
          style={{
            position: "absolute",
            bottom: "1rem",
            right: "1rem",
            width: 16,
            height: 16,
            borderBottom: `1.5px solid ${accent}55`,
            borderRight: `1.5px solid ${accent}55`,
          }}
        />
        {/* Image label */}
        <div
          style={{
            position: "absolute",
            bottom: "1rem",
            left: "1rem",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              background: "rgba(4,4,4,0.78)",
              backdropFilter: "blur(10px)",
              borderLeft: `2px solid ${accent}`,
              padding: "0.25rem 0.625rem",
              fontSize: "0.55rem",
              fontWeight: 700,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.7)",
            }}
          >
            {product.artwork.overline}
          </span>
        </div>
      </div>

      {/* RIGHT — info */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "2.5rem 2rem 2rem",
          gap: "1.5rem",
        }}
      >
        {/* Top meta */}
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.58rem",
              fontWeight: 700,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.3)",
              marginBottom: "1.25rem",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: accent,
                boxShadow: `0 0 8px ${accent}`,
                flexShrink: 0,
              }}
            />
            {product.dropLabel}
          </div>

          <h3
            style={{
              fontFamily: "var(--font-bebas), Impact, sans-serif",
              fontSize: "clamp(2.4rem, 4vw, 3.5rem)",
              lineHeight: 0.86,
              letterSpacing: "0.015em",
              textTransform: "uppercase",
              color: "#fafafa",
              margin: "0 0 1rem",
            }}
          >
            {product.name}
          </h3>

          <p
            style={{
              fontSize: "0.82rem",
              lineHeight: 1.72,
              color: "rgba(255,255,255,0.4)",
              maxWidth: "28rem",
            }}
          >
            {product.supportingCopy}
          </p>
        </div>

        {/* Bottom: price + CTA */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "0.5rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-bebas), Impact, sans-serif",
                fontSize: "clamp(2.8rem, 5vw, 4.2rem)",
                lineHeight: 1,
                color: accent,
                letterSpacing: "0.02em",
              }}
            >
              {formatPrice(product.price)}
            </span>
            <span
              style={{
                fontSize: "0.6rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.25)",
              }}
            >
              inkl. MwSt.
            </span>
          </div>

          <Link
            href={product.href}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.625rem",
              alignSelf: "flex-start",
              padding: "0.8rem 1.75rem",
              background: ctaBg[product.accent],
              color: ctaColor[product.accent],
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              textDecoration: "none",
              border: ctaBorder[product.accent],
              boxShadow: ctaShadow[product.accent],
              transition: "transform 0.3s, box-shadow 0.3s",
            }}
            onMouseEnter={(e) => {
              const a = e.currentTarget as HTMLAnchorElement;
              a.style.transform = "translateY(-2px)";
              a.style.boxShadow =
                product.accent === "red"
                  ? "0 20px 48px rgba(227,30,36,0.36)"
                  : product.accent === "yellow"
                    ? "0 18px 44px rgba(255,198,0,0.26)"
                    : "0 14px 36px rgba(255,255,255,0.08)";
            }}
            onMouseLeave={(e) => {
              const a = e.currentTarget as HTMLAnchorElement;
              a.style.transform = "translateY(0)";
              a.style.boxShadow = ctaShadow[product.accent];
            }}
          >
            {product.ctaLabel}
            <ArrowRight size={13} aria-hidden />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Secondary card: compact horizontal — small image + quick info ── */
function SecondaryCard({ product, index }: { product: FeaturedMerchProduct; index: number }) {
  const prefersReducedMotion = useReducedMotion();
  const glow = accentGlow[product.accent];
  const accent = accentColor[product.accent];

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: E, delay: index * 0.1 }}
      style={{
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, rgba(18,18,18,0.92), rgba(7,7,7,0.98))",
        border: "1px solid rgba(255,255,255,0.07)",
        boxShadow: "0 16px 48px rgba(0,0,0,0.28)",
        display: "grid",
        gridTemplateColumns: "120px 1fr",
        transition: "border-color 0.35s, box-shadow 0.35s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(255,255,255,0.13)";
        el.style.boxShadow = `0 24px 64px rgba(0,0,0,0.38), 0 0 40px ${glow}`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(255,255,255,0.07)";
        el.style.boxShadow = "0 16px 48px rgba(0,0,0,0.28)";
      }}
    >
      {/* Accent wash */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 0% 50%, ${glow}, transparent 50%)`,
          pointerEvents: "none",
        }}
      />
      {/* Top line */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: `linear-gradient(90deg, ${accent}44, transparent 50%)`,
        }}
      />

      {/* Image */}
      <div
        style={{
          position: "relative",
          background: "rgba(5,5,5,0.7)",
          borderRight: "1px solid rgba(255,255,255,0.05)",
          overflow: "hidden",
        }}
        className="group"
      >
        <Image
          src={product.artwork.src}
          alt={product.artwork.alt}
          fill
          sizes="120px"
          className="object-contain object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          style={{ padding: "1rem" }}
        />
        {/* Corner accent */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "0.5rem",
            left: "0.5rem",
            width: 10,
            height: 10,
            borderTop: `1px solid ${accent}`,
            borderLeft: `1px solid ${accent}`,
          }}
        />
      </div>

      {/* Info */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "1.25rem 1.25rem 1.25rem 1rem",
          gap: "0.75rem",
        }}
      >
        {/* Top */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.375rem",
              marginBottom: "0.5rem",
            }}
          >
            <span
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: accent,
                boxShadow: `0 0 6px ${accent}`,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: "0.55rem",
                fontWeight: 700,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.28)",
              }}
            >
              {product.dropLabel}
            </span>
          </div>
          <h3
            style={{
              fontFamily: "var(--font-bebas), Impact, sans-serif",
              fontSize: "clamp(1.4rem, 2.5vw, 1.8rem)",
              lineHeight: 0.9,
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              color: "#fafafa",
              margin: "0 0 0.5rem",
            }}
          >
            {product.name}
          </h3>
          <p
            style={{
              fontSize: "0.72rem",
              lineHeight: 1.55,
              color: "rgba(255,255,255,0.35)",
            }}
          >
            {product.supportingCopy}
          </p>
        </div>

        {/* Bottom: price + link */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-bebas), Impact, sans-serif",
              fontSize: "1.6rem",
              lineHeight: 1,
              color: accent,
              letterSpacing: "0.03em",
            }}
          >
            {formatPrice(product.price)}
          </span>
          <Link
            href={product.href}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.5rem 1rem",
              background: ctaBg[product.accent],
              color: ctaColor[product.accent],
              fontSize: "0.58rem",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              textDecoration: "none",
              border: ctaBorder[product.accent],
              transition: "transform 0.25s, opacity 0.25s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
            }}
          >
            {product.ctaLabel}
            <ArrowRight size={11} aria-hidden />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Main section ── */
export default function FeaturedMerchSection({ merch }: FeaturedMerchSectionProps) {
  const [leadProduct, ...secondaryProducts] = merch.products;
  const prefersReducedMotion = useReducedMotion();

  if (!leadProduct) return null;

  return (
    <section
      id="featured-merch"
      aria-labelledby="featured-merch-heading"
      style={{
        position: "relative",
        scrollMarginTop: "7rem",
        overflow: "hidden",
        borderTop: "1px solid rgba(255,255,255,0.055)",
        padding: "5.5rem 0 6.5rem",
      }}
    >
      {/* Background layers */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 8% 88%, rgba(227,30,36,0.11), transparent 36%), radial-gradient(ellipse at 90% 6%, rgba(255,198,0,0.07), transparent 30%), linear-gradient(180deg, rgba(13,13,13,0.97), rgba(6,6,6,1))",
          zIndex: 0,
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.011) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.011) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(180deg, rgba(0,0,0,0.35), transparent 75%)",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "88rem",
          margin: "0 auto",
          padding: "0 1.5rem",
        }}
      >
        {/* ── Section header ── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0",
            marginBottom: "3.5rem",
          }}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: E }}
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "2rem",
              flexWrap: "wrap",
            }}
          >
            {/* Left: eyebrow + heading */}
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.625rem",
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(255,255,255,0.025)",
                  padding: "0.35rem 0.75rem",
                  marginBottom: "1.25rem",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#E31E24",
                    boxShadow: "0 0 14px rgba(227,30,36,0.65)",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: "0.58rem",
                    fontWeight: 700,
                    letterSpacing: "0.36em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.45)",
                  }}
                >
                  {merch.sectionLabel}
                </span>
              </div>
              <h2
                id="featured-merch-heading"
                style={{
                  fontFamily: "var(--font-bebas), Impact, sans-serif",
                  fontSize: "clamp(3rem, 6.5vw, 5.5rem)",
                  lineHeight: 0.84,
                  letterSpacing: "0.015em",
                  textTransform: "uppercase",
                  color: "#fafafa",
                  margin: 0,
                }}
              >
                {merch.heading}
              </h2>
            </div>

            {/* Right: copy + CTA */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
                maxWidth: "28rem",
                alignSelf: "flex-end",
              }}
            >
              <p
                style={{
                  fontSize: "0.85rem",
                  lineHeight: 1.75,
                  color: "rgba(255,255,255,0.38)",
                  margin: 0,
                }}
              >
                {merch.supportingCopy}
              </p>
              <Link
                href="/produkte"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  alignSelf: "flex-start",
                  padding: "0.6rem 1.1rem",
                  border: "1px solid rgba(255,255,255,0.09)",
                  background: "rgba(255,255,255,0.03)",
                  color: "rgba(255,255,255,0.5)",
                  fontSize: "0.58rem",
                  fontWeight: 700,
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "border-color 0.25s, color 0.25s, background 0.25s",
                }}
                onMouseEnter={(e) => {
                  const a = e.currentTarget as HTMLAnchorElement;
                  a.style.borderColor = "rgba(255,255,255,0.2)";
                  a.style.color = "#fff";
                  a.style.background = "rgba(255,255,255,0.055)";
                }}
                onMouseLeave={(e) => {
                  const a = e.currentTarget as HTMLAnchorElement;
                  a.style.borderColor = "rgba(255,255,255,0.09)";
                  a.style.color = "rgba(255,255,255,0.5)";
                  a.style.background = "rgba(255,255,255,0.03)";
                }}
              >
                <ShoppingBag size={11} aria-hidden />
                Shop All Merch
                <ArrowRight size={11} aria-hidden />
              </Link>
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: E, delay: 0.15 }}
            style={{
              height: 1,
              marginTop: "2.5rem",
              background:
                "linear-gradient(90deg, rgba(227,30,36,0.5), rgba(255,198,0,0.2), transparent 70%)",
              transformOrigin: "left",
            }}
          />
        </div>

        {/* ── Cards layout ── */}
        <div
          style={{
            display: "grid",
            gap: "1rem",
            gridTemplateColumns: "1fr",
          }}
          className="lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]"
        >
          {/* Lead card — horizontal split */}
          <LeadCard product={leadProduct} />

          {/* Secondary cards — stacked */}
          <div
            style={{
              display: "grid",
              gap: "1rem",
              gridTemplateRows: "1fr 1fr",
            }}
          >
            {secondaryProducts.map((product, i) => (
              <SecondaryCard key={product.id} product={product} index={i + 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
