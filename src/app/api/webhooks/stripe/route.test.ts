import { beforeEach, describe, expect, it, vi } from "vitest";

const { constructEventMock, listLineItemsMock, createIfNotExistsMock } = vi.hoisted(() => ({
  constructEventMock: vi.fn(),
  listLineItemsMock: vi.fn(),
  createIfNotExistsMock: vi.fn(),
}));

vi.mock("@/lib/stripe", () => ({
  getStripeServerClient: () => ({
    webhooks: {
      constructEvent: constructEventMock,
    },
    checkout: {
      sessions: {
        listLineItems: listLineItemsMock,
      },
    },
  }),
}));

vi.mock("@/lib/sanity/client", () => ({
  authenticatedClient: {
    createIfNotExists: createIfNotExistsMock,
  },
}));

import { POST } from "./route";

describe("POST /api/webhooks/stripe", () => {
  beforeEach(() => {
    process.env.STRIPE_WEBHOOK_SECRET = "whsec_test";
    constructEventMock.mockReset();
    listLineItemsMock.mockReset();
    createIfNotExistsMock.mockReset();
  });

  it("rejects invalid stripe signature", async () => {
    constructEventMock.mockImplementation(() => {
      throw new Error("invalid signature");
    });

    const request = new Request("http://localhost:3000/api/webhooks/stripe", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "stripe-signature": "t=123,v1=invalid",
      },
      body: JSON.stringify({ id: "evt_1" }),
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.error).toBe("Invalid Stripe signature");
    expect(createIfNotExistsMock).not.toHaveBeenCalled();
  });

  it("ignores non-checkout events", async () => {
    constructEventMock.mockReturnValue({
      id: "evt_2",
      type: "payment_intent.succeeded",
      data: { object: {} },
    });

    const request = new Request("http://localhost:3000/api/webhooks/stripe", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "stripe-signature": "t=123,v1=valid",
      },
      body: JSON.stringify({ id: "evt_2" }),
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({
      received: true,
      ignored: true,
      eventType: "payment_intent.succeeded",
    });
    expect(createIfNotExistsMock).not.toHaveBeenCalled();
  });

  it("persists checkout.session.completed order snapshot", async () => {
    constructEventMock.mockReturnValue({
      id: "evt_3",
      type: "checkout.session.completed",
      data: {
        object: {
          id: "cs_test_123",
          created: 1700000000,
          currency: "eur",
          amount_subtotal: 3998,
          amount_total: 4798,
          payment_status: "paid",
          payment_intent: "pi_test_123",
          customer: "cus_test_123",
          customer_details: {
            email: "buyer@example.com",
            name: "Max Mustermann",
            address: {
              line1: "Musterstrasse 1",
              city: "Wien",
              postal_code: "1010",
              country: "AT",
            },
          },
        },
      },
    });

    listLineItemsMock.mockResolvedValue({
      data: [
        {
          id: "li_123",
          description: "Test Shirt",
          quantity: 2,
          amount_subtotal: 3998,
          price: {
            id: "price_1",
            unit_amount: 1999,
            product: {
              id: "prod_1",
              metadata: {
                productId: "product-1",
              },
              name: "Test Shirt",
            },
          },
        },
      ],
    });

    const request = new Request("http://localhost:3000/api/webhooks/stripe", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "stripe-signature": "t=123,v1=valid",
      },
      body: JSON.stringify({ id: "evt_3" }),
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({ received: true, orderId: "order.cs_test_123" });

    expect(createIfNotExistsMock).toHaveBeenCalledTimes(1);
    expect(createIfNotExistsMock).toHaveBeenCalledWith(
      expect.objectContaining({
        _id: "order.cs_test_123",
        _type: "order",
        stripeSessionId: "cs_test_123",
        stripePaymentIntentId: "pi_test_123",
        customerEmail: "buyer@example.com",
        customerName: "Max Mustermann",
        subtotal: 39.98,
        total: 47.98,
        currency: "EUR",
        paymentStatus: "paid",
      })
    );

    const persistedOrder = createIfNotExistsMock.mock.calls[0][0];
    expect(persistedOrder.items).toEqual([
      expect.objectContaining({
        productId: "product-1",
        name: "Test Shirt",
        quantity: 2,
        unitPrice: 19.99,
      }),
    ]);
  });
});
