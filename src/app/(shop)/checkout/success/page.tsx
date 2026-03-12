"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

export default function CheckoutSuccessPage() {
  const clearCart = useCartStore((state) => state.clearCart);
  const closeCart = useCartStore((state) => state.closeCart);
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    clearCart();
    closeCart();

    const params = new URLSearchParams(window.location.search);
    setSessionId(params.get("session_id"));
  }, [clearCart, closeCart]);

  return (
    <div className="bg-street-black min-h-screen">
      <div className="container mx-auto flex min-h-[70vh] items-center justify-center px-4 py-12">
        <section className="bg-concrete-900 w-full max-w-2xl p-8 text-center md:p-12">
          <CheckCircle2 className="text-street-red mx-auto mb-4 h-14 w-14" aria-hidden />
          <h1 className="font-bebas text-street-white text-4xl uppercase md:text-5xl">
            Zahlung erfolgreich
          </h1>
          <p className="text-concrete-300 mt-4">
            Danke für deine Bestellung. Wir bereiten alles vor und senden dir in Kürze eine
            Bestellbestätigung per E-Mail.
          </p>
          {sessionId && <p className="text-concrete-500 mt-4 text-xs">Session: {sessionId}</p>}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/produkte"
              className="bg-street-red text-street-white px-6 py-3 text-sm font-bold uppercase"
            >
              Weiter einkaufen
            </Link>
            <Link
              href="/cart"
              className="border-concrete-600 text-street-white border px-6 py-3 text-sm font-bold uppercase"
            >
              Zum Warenkorb
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
