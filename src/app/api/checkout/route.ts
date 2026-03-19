import { NextResponse } from "next/server";
import { z } from "zod";
import { toMinorUnits } from "@/lib/commerce";
import { authenticatedClient } from "@/lib/sanity/client";
import { getStripeServerClient } from "@/lib/stripe";

const checkoutPayloadSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        variantId: z.string().min(1).optional(),
        quantity: z.number().int().positive().max(50),
      })
    )
    .min(1)
    .max(100),
});

interface CheckoutProduct {
  _id: string;
  name: string;
  price: number;
  imageUrl?: string;
  variants?: Array<{
    sku?: string;
    stock?: number;
    price?: number;
    size?: string;
    color?: string;
  }>;
}

class CheckoutBadRequestError extends Error {}

const checkoutProductQuery = `*[
  _type == "product" &&
  _id in $productIds &&
  coalesce(status, "active") == "active"
]{
  _id,
  name,
  price,
  "imageUrl": coalesce(images[0].asset->url, images[0].sourceUrl),
  "variants": coalesce(variants, [])[]{
    sku,
    stock,
    price,
    size,
    color
  }
}`;

function buildBaseUrl(request: Request): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  const origin =
    configured && configured.trim().length > 0 ? configured : new URL(request.url).origin;
  return origin.replace(/\/$/, "");
}

export async function POST(request: Request) {
  let parsedBody: unknown;

  try {
    parsedBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültiger Request-Body" }, { status: 400 });
  }

  const payload = checkoutPayloadSchema.safeParse(parsedBody);
  if (!payload.success) {
    return NextResponse.json(
      {
        error: "Ungültige Checkout-Daten",
        details: payload.error.flatten(),
      },
      { status: 400 }
    );
  }

  try {
    const mergedItems = new Map<
      string,
      { productId: string; variantId?: string; quantity: number }
    >();

    for (const item of payload.data.items) {
      const key = `${item.productId}:${item.variantId ?? "default"}`;
      const current = mergedItems.get(key);
      if (current) {
        current.quantity += item.quantity;
      } else {
        mergedItems.set(key, { ...item });
      }
    }

    const normalizedItems = Array.from(mergedItems.values());
    const productIds = Array.from(new Set(normalizedItems.map((item) => item.productId)));

    const products = await authenticatedClient.fetch<CheckoutProduct[]>(checkoutProductQuery, {
      productIds,
    });

    const productsById = new Map(products.map((product) => [product._id, product]));

    const lineItems = normalizedItems.map((item) => {
      const product = productsById.get(item.productId);
      if (!product) {
        throw new CheckoutBadRequestError(`Produkt nicht gefunden: ${item.productId}`);
      }

      const variant = item.variantId
        ? product.variants?.find((candidate) => candidate.sku === item.variantId)
        : undefined;

      if (item.variantId && !variant) {
        throw new CheckoutBadRequestError(`Variante nicht gefunden: ${item.variantId}`);
      }

      if (typeof variant?.stock === "number" && variant.stock < item.quantity) {
        throw new CheckoutBadRequestError(`Nicht genug Bestand für ${product.name}`);
      }

      const unitPrice = variant?.price ?? product.price;
      if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
        throw new CheckoutBadRequestError(`Ungültiger Preis für ${product.name}`);
      }

      const variantLabel = [variant?.size, variant?.color].filter(Boolean).join(" / ");
      const productName = variantLabel ? `${product.name} (${variantLabel})` : product.name;

      return {
        price_data: {
          currency: "eur",
          unit_amount: toMinorUnits(unitPrice),
          product_data: {
            name: productName,
            images: product.imageUrl ? [product.imageUrl] : undefined,
            metadata: {
              productId: product._id,
              variantId: item.variantId ?? "",
            },
          },
        },
        quantity: item.quantity,
      };
    });

    const baseUrl = buildBaseUrl(request);

    try {
      const stripe = getStripeServerClient();
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        line_items: lineItems,
        success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}/cart?checkout=cancelled`,
        locale: "de",
        metadata: {
          source: "streetshop-cart",
          cartSize: String(normalizedItems.length),
        },
      });

      if (!session.url) {
        return NextResponse.json({ error: "Stripe Checkout URL fehlt" }, { status: 500 });
      }

      return NextResponse.json({ sessionId: session.id, url: session.url });
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (message === "Missing STRIPE_SECRET_KEY") {
        const demoSessionId = `demo_${Date.now()}`;
        const url = `${baseUrl}/checkout?demo=1&session_id=${encodeURIComponent(demoSessionId)}`;
        return NextResponse.json({ sessionId: demoSessionId, url });
      }

      throw error;
    }
  } catch (error) {
    if (error instanceof CheckoutBadRequestError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    console.error("Checkout session creation failed", error);
    return NextResponse.json({ error: "Checkout konnte nicht erstellt werden." }, { status: 500 });
  }
}
