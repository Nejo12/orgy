"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import type { CartItem as CartItemType } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <li
      style={{
        display: "flex",
        gap: "0.875rem",
        padding: "1rem 0",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      {/* Image container */}
      <div
        style={{
          width: 72,
          height: 72,
          flexShrink: 0,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.07)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {item.image?.url && (
          <Image
            src={item.image.url}
            alt={item.image.alt || item.name}
            fill
            className="object-cover"
            sizes="72px"
          />
        )}
      </div>

      {/* Content */}
      <div style={{ minWidth: 0, flex: 1 }}>
        {/* Product name */}
        <Link
          href={`/produkte/${item.slug}`}
          style={{
            color: "#e0e0e0",
            fontSize: "0.8rem",
            fontWeight: 600,
            textDecoration: "none",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.color = "#E31E24";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.color = "#e0e0e0";
          }}
        >
          {item.name}
        </Link>

        {/* Variant */}
        {item.variant && (
          <p
            style={{
              color: "rgba(255,255,255,0.35)",
              fontSize: "0.7rem",
              marginTop: "0.25rem",
              margin: "0.25rem 0 0",
            }}
          >
            {[item.variant.size, item.variant.color].filter(Boolean).join(" · ")}
          </p>
        )}

        {/* Price */}
        <p
          style={{
            color: "#fafafa",
            fontSize: "0.85rem",
            fontWeight: 700,
            marginTop: "0.375rem",
            margin: "0.375rem 0 0",
          }}
        >
          {formatPrice(item.price)}
        </p>

        {/* Quantity row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginTop: "0.625rem",
          }}
        >
          {/* Minus */}
          <button
            type="button"
            onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)}
            aria-label={`Menge reduzieren für ${item.name}`}
            style={{
              width: 28,
              height: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.03)",
              color: "rgba(255,255,255,0.6)",
              cursor: "pointer",
              transition: "border-color 0.2s, color 0.2s",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              const b = e.currentTarget;
              b.style.borderColor = "rgba(227,30,36,0.5)";
              b.style.color = "#E31E24";
            }}
            onMouseLeave={(e) => {
              const b = e.currentTarget;
              b.style.borderColor = "rgba(255,255,255,0.1)";
              b.style.color = "rgba(255,255,255,0.6)";
            }}
          >
            <Minus size={12} aria-hidden />
          </button>

          {/* Quantity */}
          <span
            aria-label="Menge"
            style={{
              color: "#fafafa",
              fontSize: "0.8rem",
              minWidth: 20,
              textAlign: "center",
            }}
          >
            {item.quantity}
          </span>

          {/* Plus */}
          <button
            type="button"
            onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)}
            aria-label={`Menge erhöhen für ${item.name}`}
            style={{
              width: 28,
              height: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.03)",
              color: "rgba(255,255,255,0.6)",
              cursor: "pointer",
              transition: "border-color 0.2s, color 0.2s",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              const b = e.currentTarget;
              b.style.borderColor = "rgba(227,30,36,0.5)";
              b.style.color = "#E31E24";
            }}
            onMouseLeave={(e) => {
              const b = e.currentTarget;
              b.style.borderColor = "rgba(255,255,255,0.1)";
              b.style.color = "rgba(255,255,255,0.6)";
            }}
          >
            <Plus size={12} aria-hidden />
          </button>

          {/* Remove */}
          <button
            type="button"
            onClick={() => removeItem(item.productId, item.variantId)}
            aria-label={`${item.name} aus Warenkorb entfernen`}
            style={{
              marginLeft: "auto",
              color: "rgba(255,255,255,0.25)",
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              padding: 4,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#E31E24";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.25)";
            }}
          >
            <Trash2 size={16} aria-hidden />
          </button>
        </div>
      </div>
    </li>
  );
}
