"use client";

import Link from "next/link";
import { Button } from "@/components/ui";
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
    <section className="bg-concrete-900 mt-6 p-4" aria-label="Warenkorb Zusammenfassung">
      <div className="space-y-2 text-sm">
        <div className="text-concrete-300 flex items-center justify-between">
          <span>Zwischensumme</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="text-concrete-300 flex items-center justify-between">
          <span>Versand</span>
          <span>{shipping === 0 ? "Kostenlos" : formatPrice(shipping)}</span>
        </div>
        <div className="text-concrete-300 flex items-center justify-between">
          <span>Steuer</span>
          <span>{formatPrice(tax)}</span>
        </div>
      </div>

      <div className="border-concrete-700 mt-3 flex items-center justify-between border-t pt-3">
        <span className="text-street-white font-bold uppercase">Gesamt</span>
        <span className="text-street-white text-lg font-bold">{formatPrice(total)}</span>
      </div>

      <Link
        href="/cart"
        onClick={closeCart}
        className="border-concrete-700 text-street-white hover:border-street-red mt-4 block w-full border px-6 py-3 text-center text-sm font-bold uppercase transition-colors"
      >
        Zum Warenkorb
      </Link>

      <Button type="button" variant="ghost" className="mt-3 w-full" onClick={clearCart}>
        Warenkorb leeren
      </Button>
    </section>
  );
}
