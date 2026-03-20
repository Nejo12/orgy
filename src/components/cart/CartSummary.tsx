"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";

export default function CartSummary() {
  const subtotal = useCartStore((state) => state.subtotal);
  const shipping = useCartStore((state) => state.shipping);
  const tax = useCartStore((state) => state.tax);
  const total = useCartStore((state) => state.total);
  const clearCart = useCartStore((state) => state.clearCart);
  const closeCart = useCartStore((state) => state.closeCart);

  return (
    <section aria-label="Warenkorb Zusammenfassung">
      {/* Line items */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.8rem",
            color: "rgba(255,255,255,0.45)",
          }}
        >
          <span>Zwischensumme</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.8rem",
            color: "rgba(255,255,255,0.45)",
          }}
        >
          <span>Versand</span>
          <span>{shipping === 0 ? "Kostenlos" : formatPrice(shipping)}</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.8rem",
            color: "rgba(255,255,255,0.45)",
          }}
        >
          <span>Steuer</span>
          <span>{formatPrice(tax)}</span>
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          height: 1,
          background: "rgba(255,255,255,0.08)",
          margin: "0.75rem 0",
        }}
      />

      {/* Total row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span
          style={{
            fontFamily: "var(--font-bebas), Impact, sans-serif",
            fontSize: "1.1rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#fafafa",
          }}
        >
          Gesamt
        </span>
        <span
          style={{
            fontFamily: "var(--font-bebas), Impact, sans-serif",
            fontSize: "1.4rem",
            letterSpacing: "0.06em",
            color: "#E31E24",
          }}
        >
          {formatPrice(total)}
        </span>
      </div>

      {/* Checkout button */}
      <Link
        href="/checkout"
        onClick={closeCart}
        style={{
          display: "block",
          width: "100%",
          marginTop: "1rem",
          padding: "0.875rem",
          background: "#E31E24",
          color: "#fff",
          fontFamily: "var(--font-bebas), Impact, sans-serif",
          fontSize: "1.1rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          textAlign: "center",
          textDecoration: "none",
          transition: "background 0.25s",
          boxSizing: "border-box",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.background = "#C4151C";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.background = "#E31E24";
        }}
      >
        Zur Kasse
      </Link>

      {/* Secondary cart link */}
      <Link
        href="/cart"
        onClick={closeCart}
        style={{
          display: "block",
          width: "100%",
          marginTop: "0.5rem",
          padding: "0.625rem",
          border: "1px solid rgba(255,255,255,0.12)",
          color: "rgba(255,255,255,0.5)",
          fontSize: "0.75rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          textAlign: "center",
          textDecoration: "none",
          transition: "border-color 0.2s, color 0.2s",
          boxSizing: "border-box",
        }}
        onMouseEnter={(e) => {
          const a = e.currentTarget as HTMLAnchorElement;
          a.style.color = "#fff";
          a.style.borderColor = "rgba(255,255,255,0.3)";
        }}
        onMouseLeave={(e) => {
          const a = e.currentTarget as HTMLAnchorElement;
          a.style.color = "rgba(255,255,255,0.5)";
          a.style.borderColor = "rgba(255,255,255,0.12)";
        }}
      >
        Zum Warenkorb
      </Link>

      {/* Clear cart */}
      <button
        type="button"
        onClick={clearCart}
        style={{
          display: "block",
          width: "100%",
          marginTop: "0.75rem",
          padding: 0,
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: "0.7rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.25)",
          textAlign: "center",
          transition: "color 0.2s",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.color = "rgba(227,30,36,0.7)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.25)";
        }}
      >
        Warenkorb leeren
      </button>
    </section>
  );
}
