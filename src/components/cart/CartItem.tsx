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
    <li className="border-concrete-800 flex gap-4 border-b py-4">
      <div className="bg-concrete-900 relative h-20 w-20 flex-shrink-0 overflow-hidden">
        {item.image?.url ? (
          <Image
            src={item.image.url}
            alt={item.image.alt || item.name}
            fill
            className="object-cover"
            sizes="80px"
          />
        ) : (
          <div className="text-concrete-500 flex h-full w-full items-center justify-center text-xs">
            Kein Bild
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <Link
          href={`/produkte/${item.slug}`}
          className="text-street-white hover:text-street-red line-clamp-2 text-sm font-semibold transition-colors"
        >
          {item.name}
        </Link>

        {item.variant && (
          <p className="text-concrete-400 mt-1 text-xs">
            {[item.variant.size, item.variant.color].filter(Boolean).join(" · ")}
          </p>
        )}

        <p className="text-street-white mt-2 text-sm font-bold">{formatPrice(item.price)}</p>

        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)}
            className="border-concrete-700 text-street-white hover:border-street-red hover:text-street-red flex h-7 w-7 items-center justify-center border transition-colors"
            aria-label={`Menge reduzieren für ${item.name}`}
          >
            <Minus size={14} aria-hidden />
          </button>

          <span className="text-street-white w-8 text-center text-sm" aria-label="Menge">
            {item.quantity}
          </span>

          <button
            type="button"
            onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)}
            className="border-concrete-700 text-street-white hover:border-street-red hover:text-street-red flex h-7 w-7 items-center justify-center border transition-colors"
            aria-label={`Menge erhöhen für ${item.name}`}
          >
            <Plus size={14} aria-hidden />
          </button>

          <button
            type="button"
            onClick={() => removeItem(item.productId, item.variantId)}
            className="text-concrete-400 hover:text-street-red ml-2 transition-colors"
            aria-label={`${item.name} aus Warenkorb entfernen`}
          >
            <Trash2 size={16} aria-hidden />
          </button>
        </div>
      </div>
    </li>
  );
}
