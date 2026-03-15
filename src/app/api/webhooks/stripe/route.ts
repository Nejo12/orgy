import { NextResponse } from "next/server";
import Stripe from "stripe";
import { authenticatedClient } from "@/lib/sanity/client";
import { getStripeServerClient } from "@/lib/stripe";

export const runtime = "nodejs";

function toMajorUnits(amount: number | null | undefined): number {
  if (typeof amount !== "number") {
    return 0;
  }

  return Math.round((amount / 100) * 100) / 100;
}

function normalizePaymentStatus(status: Stripe.Checkout.Session.PaymentStatus | null | undefined) {
  if (status === "paid") {
    return "paid";
  }

  if (status === "unpaid" || status === "no_payment_required") {
    return "pending";
  }

  return "failed";
}

function getStripeId(
  value: string | Stripe.PaymentIntent | Stripe.Customer | Stripe.DeletedCustomer | null
) {
  if (!value) {
    return undefined;
  }

  if (typeof value === "string") {
    return value;
  }

  return value.id;
}

function getExpandedProduct(lineItem: Stripe.LineItem): Stripe.Product | null {
  const product = lineItem.price?.product;
  if (!product || typeof product === "string" || "deleted" in product) {
    return null;
  }

  return product;
}

export async function POST(request: Request) {
  const stripe = getStripeServerClient();

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json({ error: "Missing STRIPE_WEBHOOK_SECRET" }, { status: 500 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header" }, { status: 400 });
  }

  const rawBody = await request.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: "Invalid Stripe signature" }, { status: 400 });
  }

  if (event.type !== "checkout.session.completed") {
    return NextResponse.json({ received: true, ignored: true, eventType: event.type });
  }

  try {
    const session = event.data.object as Stripe.Checkout.Session;

    if (!session.id) {
      return NextResponse.json({ error: "Missing checkout session id" }, { status: 400 });
    }

    const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
      limit: 100,
      expand: ["data.price.product"],
    });

    const customerEmail = session.customer_details?.email || session.customer_email || "";
    const customerName = session.customer_details?.name || undefined;
    const address = session.customer_details?.address;

    const items = lineItems.data.map((line, index) => {
      const expandedProduct = getExpandedProduct(line);
      const productMetadata = expandedProduct?.metadata || {};
      const quantity = line.quantity ?? 1;
      const fallbackUnitMinor =
        typeof line.amount_subtotal === "number" && quantity > 0
          ? Math.round(line.amount_subtotal / quantity)
          : 0;
      const unitPriceMinor = line.price?.unit_amount ?? fallbackUnitMinor;

      return {
        _key: line.id || `${session.id}-line-${index}`,
        productId: productMetadata.productId || expandedProduct?.id || line.price?.id || "",
        name: line.description || expandedProduct?.name || "Artikel",
        quantity,
        unitPrice: toMajorUnits(unitPriceMinor),
      };
    });

    const orderDocument = {
      _id: `order.${session.id}`,
      _type: "order",
      stripeSessionId: session.id,
      stripePaymentIntentId: getStripeId(session.payment_intent),
      stripeCustomerId: getStripeId(session.customer),
      customerEmail,
      customerName,
      shippingAddress: address
        ? {
            line1: address.line1 || "",
            line2: address.line2 || undefined,
            city: address.city || "",
            state: address.state || undefined,
            postalCode: address.postal_code || "",
            country: address.country || "",
          }
        : undefined,
      items,
      subtotal: toMajorUnits(session.amount_subtotal),
      total: toMajorUnits(session.amount_total),
      currency: (session.currency || "eur").toUpperCase(),
      paymentStatus: normalizePaymentStatus(session.payment_status),
      createdAt: new Date(session.created * 1000).toISOString(),
    };

    await authenticatedClient.createIfNotExists(orderDocument);

    return NextResponse.json({ received: true, orderId: orderDocument._id });
  } catch (error) {
    console.error("Failed to process Stripe webhook", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
