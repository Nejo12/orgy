import { ReactElement } from "react";
import { RenderOptions, render } from "@testing-library/react";
import type { CartItem, OrderSnapshotPayload } from "@/types";

export function renderWithProviders(ui: ReactElement, options?: Omit<RenderOptions, "wrapper">) {
  return render(ui, options);
}

export function createMockCartItem(overrides: Partial<CartItem> = {}): CartItem {
  return {
    productId: "product_1",
    variantId: "variant_1",
    name: "Mock Product",
    slug: "mock-product",
    price: 29.99,
    quantity: 1,
    image: {
      url: "https://cdn.sanity.io/images/mock.jpg",
      alt: "Mock Product",
    },
    variant: {
      sku: "SKU-MOCK-001",
      size: "M",
      color: "Black",
    },
    ...overrides,
  };
}

export function createMockOrderSnapshot(
  overrides: Partial<OrderSnapshotPayload> = {}
): OrderSnapshotPayload {
  return {
    orderNumber: "ORD-1001",
    createdAt: new Date("2026-01-01T10:00:00.000Z").toISOString(),
    customer: {
      email: "buyer@example.com",
      firstName: "Max",
      lastName: "Mustermann",
    },
    shippingAddress: {
      firstName: "Max",
      lastName: "Mustermann",
      street: "Musterstrasse 10",
      city: "Wien",
      postalCode: "1010",
      country: "AT",
      phone: "+43123456789",
    },
    items: [
      {
        productId: "product_1",
        variantId: "variant_1",
        name: "Mock Product",
        slug: "mock-product",
        sku: "SKU-MOCK-001",
        quantity: 1,
        unitPrice: 29.99,
        lineTotal: 29.99,
        currency: "EUR",
      },
    ],
    pricing: {
      subtotal: 29.99,
      shipping: 4.99,
      tax: 6,
      discount: 0,
      total: 40.98,
      currency: "EUR",
    },
    stripe: {
      checkoutSessionId: "cs_test_123",
      paymentIntentId: "pi_test_123",
      customerId: "cus_test_123",
    },
    paymentStatus: "paid",
    fulfillmentStatus: "unfulfilled",
    ...overrides,
  };
}
