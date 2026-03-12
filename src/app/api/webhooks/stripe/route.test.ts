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

  it("persists checkout.session.completed orders idempotently", async () => {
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
          total_details: {
            amount_discount: 0,
            amount_tax: 800,
          },
          shipping_cost: {
            amount_total: 0,
          },
          payment_status: "paid",
          payment_intent: "pi_test_123",
          customer: "cus_test_123",
          customer_details: {
            email: "buyer@example.com",
            name: "Max Mustermann",
            phone: "+43123456789",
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
          amount_total: 3998,
          currency: "eur",
          price: {
            unit_amount: 1999,
            product: {
              metadata: {
                productId: "product-1",
                variantId: "SKU-1",
              },
              images: ["https://cdn.example.com/test-shirt.jpg"],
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

    expect(listLineItemsMock).toHaveBeenCalledWith("cs_test_123", {
      limit: 100,
      expand: ["data.price.product"],
    });

    expect(createIfNotExistsMock).toHaveBeenCalledTimes(1);
    expect(createIfNotExistsMock).toHaveBeenCalledWith(
      expect.objectContaining({
        _id: "order.cs_test_123",
        _type: "order",
        paymentStatus: "paid",
        fulfillmentStatus: "unfulfilled",
        customer: expect.objectContaining({
          email: "buyer@example.com",
          firstName: "Max",
          lastName: "Mustermann",
        }),
        stripe: expect.objectContaining({
          checkoutSessionId: "cs_test_123",
          paymentIntentId: "pi_test_123",
          customerId: "cus_test_123",
        }),
        pricing: expect.objectContaining({
          subtotal: 39.98,
          tax: 8,
          total: 47.98,
        }),
      })
    );

    const persistedOrder = createIfNotExistsMock.mock.calls[0][0];
    expect(persistedOrder.items).toEqual([
      expect.objectContaining({
        productId: "product-1",
        variantId: "SKU-1",
        quantity: 2,
        unitPrice: 19.99,
        lineTotal: 39.98,
      }),
    ]);
  });
});
