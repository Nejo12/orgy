"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import CartItem from "@/components/cart/CartItem";
import { Button } from "@/components/ui";
import { formatPrice } from "@/lib/utils";
import { selectCartItemCount, useCartStore } from "@/store/cartStore";

interface CheckoutSessionResponse {
  sessionId: string;
  url: string;
}

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.subtotal);
  const shipping = useCartStore((state) => state.shipping);
  const tax = useCartStore((state) => state.tax);
  const total = useCartStore((state) => state.total);
  const clearCart = useCartStore((state) => state.clearCart);
  const itemCount = useCartStore(selectCartItemCount);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [checkoutCancelled, setCheckoutCancelled] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setCheckoutCancelled(params.get("checkout") === "cancelled");
  }, []);

  const checkoutPayload = useMemo(
    () => ({
      items: items.map((item) => ({
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity,
      })),
    }),
    [items]
  );

  const handleCheckout = async () => {
    if (items.length === 0) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(checkoutPayload),
      });

      const data = (await response.json()) as Partial<CheckoutSessionResponse> & {
        error?: string;
      };

      if (!response.ok || !data.url) {
        throw new Error(data.error || "Checkout konnte nicht gestartet werden.");
      }

      window.location.assign(data.url);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Checkout konnte nicht gestartet werden.";
      setErrorMessage(message);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-street-black min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="font-bebas text-street-white text-5xl uppercase md:text-6xl">Warenkorb</h1>
          <p className="text-concrete-400 mt-2 text-lg">
            {itemCount} {itemCount === 1 ? "Artikel" : "Artikel"} im Warenkorb
          </p>
        </header>

        {checkoutCancelled && (
          <div
            className="border-street-yellow bg-street-yellow/10 text-street-yellow mb-6 border px-4 py-3"
            role="status"
          >
            Checkout wurde abgebrochen. Deine Artikel sind weiterhin im Warenkorb.
          </div>
        )}

        {errorMessage && (
          <div
            className="bg-street-red/10 border-street-red text-street-red mb-6 border px-4 py-3"
            role="alert"
          >
            {errorMessage}
          </div>
        )}

        {items.length === 0 ? (
          <div className="bg-concrete-900 flex min-h-[360px] flex-col items-center justify-center px-6 text-center">
            <p className="text-street-white mb-2 text-2xl font-semibold">Dein Warenkorb ist leer</p>
            <p className="text-concrete-400 mb-6 max-w-md">
              Füge Produkte hinzu und kehre dann für den Checkout zurück.
            </p>
            <Link
              href="/produkte"
              className="bg-street-red text-street-white px-6 py-3 font-bold uppercase"
            >
              Weiter einkaufen
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <section className="bg-concrete-900">
              <ul aria-label="Warenkorb Produkte" className="px-4 md:px-6">
                {items.map((item) => (
                  <CartItem key={`${item.productId}-${item.variantId ?? "default"}`} item={item} />
                ))}
              </ul>
            </section>

            <aside className="bg-concrete-900 h-fit p-6" aria-label="Bestellübersicht">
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

              <div className="border-concrete-700 mt-4 flex items-center justify-between border-t pt-4">
                <span className="text-street-white font-bold uppercase">Gesamt</span>
                <span className="text-street-white text-lg font-bold">{formatPrice(total)}</span>
              </div>

              <Button
                type="button"
                className="mt-6 w-full"
                onClick={handleCheckout}
                isLoading={isSubmitting}
                disabled={items.length === 0}
              >
                Sicher zur Kasse
              </Button>

              <Button type="button" variant="ghost" className="mt-3 w-full" onClick={clearCart}>
                Warenkorb leeren
              </Button>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
