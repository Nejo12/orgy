import { beforeEach, describe, expect, it, vi } from "vitest";

const { fetchProductsMock, createSessionMock, stripeSecretMissing } = vi.hoisted(() => ({
  fetchProductsMock: vi.fn(),
  createSessionMock: vi.fn(),
  stripeSecretMissing: { current: false },
}));

vi.mock("@/lib/sanity/client", () => ({
  authenticatedClient: {
    fetch: fetchProductsMock,
  },
}));

vi.mock("@/lib/stripe", () => ({
  getStripeServerClient: () => {
    if (stripeSecretMissing.current) {
      throw new Error("Missing STRIPE_SECRET_KEY");
    }

    return {
      checkout: {
        sessions: {
          create: createSessionMock,
        },
      },
    };
  },
}));

import { POST } from "./route";

describe("POST /api/checkout", () => {
  beforeEach(() => {
    fetchProductsMock.mockReset();
    createSessionMock.mockReset();
    stripeSecretMissing.current = false;
  });

  it("rejects invalid payload", async () => {
    const request = new Request("http://localhost:3000/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: [] }),
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.error).toBe("Ungültige Checkout-Daten");
    expect(fetchProductsMock).not.toHaveBeenCalled();
    expect(createSessionMock).not.toHaveBeenCalled();
  });

  it("rejects unknown products", async () => {
    fetchProductsMock.mockResolvedValue([]);

    const request = new Request("http://localhost:3000/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: "product-1", quantity: 1 }],
      }),
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.error).toContain("Produkt nicht gefunden");
    expect(createSessionMock).not.toHaveBeenCalled();
  });

  it("creates a checkout session from authoritative product data", async () => {
    fetchProductsMock.mockResolvedValue([
      {
        _id: "product-1",
        name: "Test Shirt",
        price: 19.99,
        imageUrl: "https://cdn.example.com/image.jpg",
        variants: [],
      },
    ]);

    createSessionMock.mockResolvedValue({
      id: "cs_test_123",
      url: "https://checkout.stripe.com/c/pay_test_123",
    });

    const request = new Request("http://localhost:3000/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: "product-1", quantity: 2 }],
      }),
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({
      sessionId: "cs_test_123",
      url: "https://checkout.stripe.com/c/pay_test_123",
    });

    expect(createSessionMock).toHaveBeenCalledTimes(1);
    expect(createSessionMock).toHaveBeenCalledWith(
      expect.objectContaining({
        mode: "payment",
        cancel_url: "http://localhost:3000/cart?checkout=cancelled",
        success_url: "http://localhost:3000/checkout/success?session_id={CHECKOUT_SESSION_ID}",
      })
    );

    const stripeInput = createSessionMock.mock.calls[0][0];
    expect(stripeInput.line_items[0].price_data.unit_amount).toBe(1999);
    expect(stripeInput.line_items[0].quantity).toBe(2);
  });

  it("returns a demo checkout URL when Stripe is not configured", async () => {
    stripeSecretMissing.current = true;

    fetchProductsMock.mockResolvedValue([
      {
        _id: "product-1",
        name: "Test Shirt",
        price: 19.99,
        imageUrl: "https://cdn.example.com/image.jpg",
        variants: [],
      },
    ]);

    const request = new Request("http://localhost:3000/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: "product-1", quantity: 2 }],
      }),
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.sessionId).toMatch(/^demo_/);
    expect(body.url).toContain("/checkout?demo=1&session_id=");

    const url = new URL(body.url);
    expect(url.searchParams.get("session_id")).toBe(body.sessionId);
    expect(createSessionMock).not.toHaveBeenCalled();
  });
});
