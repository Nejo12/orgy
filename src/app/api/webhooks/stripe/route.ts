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

function parseCustomerName(name: string | null | undefined): {
  firstName: string;
  lastName: string;
} {
  if (!name) {
    return { firstName: "", lastName: "" };
  }

  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return { firstName: parts[0], lastName: "" };
  }

  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(" "),
  };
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

function buildOrderNumber(session: Stripe.Checkout.Session): string {
  const datePart = new Date(session.created * 1000).toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = session.id.slice(-6).toUpperCase();
  return `ORD-${datePart}-${suffix}`;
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

    const customerName = parseCustomerName(session.customer_details?.name);
    const address = session.customer_details?.address;
    const currency = (session.currency || "eur").toUpperCase();

    const items = lineItems.data.map((line, index) => {
      const quantity = line.quantity ?? 1;
      const unitAmountMinor =
        line.price?.unit_amount ??
        (typeof line.amount_subtotal === "number" && quantity > 0
          ? Math.round(line.amount_subtotal / quantity)
          : 0);
      const lineTotalMinor = line.amount_total ?? unitAmountMinor * quantity;

      const expandedProduct =
        line.price?.product &&
        typeof line.price.product === "object" &&
        "metadata" in line.price.product
          ? line.price.product
          : null;
      const metadata = expandedProduct?.metadata ?? {};

      return {
        _key: line.id || `${session.id}-line-${index}`,
        productId: metadata.productId || "",
        variantId: metadata.variantId || undefined,
        name: line.description || expandedProduct?.name || "Artikel",
        slug: metadata.slug || undefined,
        sku: metadata.sku || undefined,
        size: metadata.size || undefined,
        color: metadata.color || undefined,
        imageUrl: expandedProduct?.images?.[0] || undefined,
        quantity,
        unitPrice: toMajorUnits(unitAmountMinor),
        lineTotal: toMajorUnits(lineTotalMinor),
        currency,
      };
    });

    const orderDocument = {
      _id: `order.${session.id}`,
      _type: "order",
      orderNumber: buildOrderNumber(session),
      createdAt: new Date(session.created * 1000).toISOString(),
      customer: {
        email: session.customer_details?.email || session.customer_email || "",
        firstName: customerName.firstName,
        lastName: customerName.lastName,
      },
      shippingAddress: {
        firstName: customerName.firstName,
        lastName: customerName.lastName,
        street: address?.line1 || "",
        city: address?.city || "",
        postalCode: address?.postal_code || "",
        country: address?.country || "",
        phone: session.customer_details?.phone || undefined,
      },
      items,
      pricing: {
        subtotal: toMajorUnits(session.amount_subtotal),
        shipping: toMajorUnits(session.shipping_cost?.amount_total),
        tax: toMajorUnits(session.total_details?.amount_tax),
        discount: toMajorUnits(session.total_details?.amount_discount),
        total: toMajorUnits(session.amount_total),
        currency,
      },
      stripe: {
        checkoutSessionId: session.id,
        paymentIntentId: getStripeId(session.payment_intent),
        customerId: getStripeId(session.customer),
      },
      paymentStatus: normalizePaymentStatus(session.payment_status),
      fulfillmentStatus: "unfulfilled",
    };

    await authenticatedClient.createIfNotExists(orderDocument);

    return NextResponse.json({ received: true, orderId: orderDocument._id });
  } catch (error) {
    console.error("Failed to process Stripe webhook", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
