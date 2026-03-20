"use client";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, X } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import type { CartItem } from "@/types";

export default function CheckoutPage() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.subtotal);
  const shipping = useCartStore((state) => state.shipping);
  const tax = useCartStore((state) => state.tax);
  const total = useCartStore((state) => state.total);

  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const redirectTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSessionId(params.get("session_id"));
  }, []);

  const successUrl = useMemo(() => {
    if (!sessionId) return null;
    return `/checkout/success?session_id=${encodeURIComponent(sessionId)}`;
  }, [sessionId]);

  useEffect(() => {
    if (!successUrl) return;

    setIsProcessing(true);

    const delayMs = prefersReducedMotion ? 0 : 900;
    redirectTimeoutRef.current = window.setTimeout(() => {
      window.location.assign(successUrl);
    }, delayMs);

    return () => {
      if (redirectTimeoutRef.current) {
        window.clearTimeout(redirectTimeoutRef.current);
      }
    };
  }, [successUrl, prefersReducedMotion]);

  const handleCancel = () => {
    if (redirectTimeoutRef.current) {
      window.clearTimeout(redirectTimeoutRef.current);
    }
    setIsProcessing(false);
    router.push("/cart");
  };

  return (
    <div className="bg-street-black min-h-screen">
      <div className="container mx-auto px-4 py-10">
        <header className="mb-8">
          <h1 className="font-bebas text-street-white text-5xl uppercase md:text-6xl">Checkout</h1>
          <p className="text-concrete-400 mt-2 text-lg">
            Demo Checkout. Kein echter Stripe Payment.
          </p>
        </header>

        {items.length === 0 ? (
          <div className="bg-concrete-900 flex min-h-[360px] flex-col items-center justify-center p-6 text-center">
            <p className="text-street-white mb-2 text-2xl font-semibold">Dein Warenkorb ist leer</p>
            <p className="text-concrete-400 mb-6 max-w-md">
              Füge Produkte hinzu, dann kannst du diesen Demo-Checkout ausführen.
            </p>
            <Link
              href="/produkte"
              className="bg-street-red text-street-white px-6 py-3 font-bold uppercase transition-colors"
            >
              Weiter einkaufen
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <section className="bg-concrete-900 p-6" aria-label="Order Review">
              <div className="mb-5 flex items-start justify-between gap-4">
                <h2 className="font-bebas text-street-white text-4xl uppercase">Order Review</h2>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="text-concrete-400 hover:text-street-red transition-colors"
                  aria-label="Checkout abbrechen"
                  disabled={isProcessing}
                >
                  <X size={20} aria-hidden />
                </button>
              </div>

              <ul className="space-y-4" aria-label="Checkout items">
                {items.map((item: CartItem) => (
                  <li
                    key={`${item.productId}-${item.variantId ?? "default"}`}
                    className="flex gap-4"
                  >
                    <div className="bg-concrete-800 relative h-16 w-16 flex-shrink-0 overflow-hidden rounded">
                      {item.image?.url ? (
                        <Image
                          src={item.image.url}
                          alt={item.image.alt || item.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      ) : (
                        <div className="bg-concrete-800 h-full w-full" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-street-white line-clamp-1 font-semibold">{item.name}</p>
                      {item.variant && (
                        <p className="text-concrete-400 mt-1 text-sm">
                          {[item.variant.size, item.variant.color].filter(Boolean).join(" · ")}
                        </p>
                      )}
                      <p className="text-street-white mt-2 text-sm font-bold">
                        {item.quantity} × {formatPrice(item.price)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <p className="text-concrete-500 text-xs tracking-[0.28em] uppercase">Session</p>
                <p className="text-concrete-300 mt-2 text-sm">{sessionId ?? "..."}</p>
              </div>
            </section>

            <aside className="bg-concrete-900 h-fit p-6" aria-label="Preisübersicht">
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

              <div className="mt-6">
                <div className="flex items-center justify-between gap-3">
                  <Button type="button" className="w-full" disabled>
                    {isProcessing ? "Processing..." : "Zur Bestätigung"}
                  </Button>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  className="mt-3 w-full"
                  onClick={handleCancel}
                  disabled={isProcessing}
                >
                  Zurück zum Warenkorb
                </Button>
              </div>
            </aside>
          </div>
        )}

        <motion.div
          aria-hidden
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: isProcessing ? 1 : 0, y: isProcessing ? 0 : 8 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none fixed inset-x-0 bottom-6 mx-auto w-full"
        >
          {isProcessing && (
            <div className="bg-street-black/80 border-concrete-800 mx-auto max-w-xl border px-4 py-3 text-center backdrop-blur-xl">
              <div className="flex items-center justify-center gap-3">
                <Loader2 size={18} className={prefersReducedMotion ? undefined : "animate-spin"} />
                <span className="text-concrete-300 text-sm">Processing demo order...</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
