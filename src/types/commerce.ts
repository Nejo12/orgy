export type CurrencyCode = "EUR";

export type SnapshotPaymentStatus = "pending" | "paid" | "failed" | "refunded";
export type SnapshotFulfillmentStatus =
  | "unfulfilled"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderAddressSnapshot {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export interface OrderCustomerSnapshot {
  email: string;
  firstName: string;
  lastName: string;
}

export interface OrderItemSnapshot {
  productId: string;
  variantId?: string;
  name: string;
  slug: string;
  sku?: string;
  size?: string;
  color?: string;
  imageUrl?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  currency: CurrencyCode;
}

export interface OrderPricingSnapshot {
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  currency: CurrencyCode;
}

export interface StripeOrderSnapshot {
  checkoutSessionId: string;
  paymentIntentId?: string;
  customerId?: string;
}

export interface OrderSnapshotPayload {
  orderNumber: string;
  createdAt: string;
  customer: OrderCustomerSnapshot;
  shippingAddress: OrderAddressSnapshot;
  items: OrderItemSnapshot[];
  pricing: OrderPricingSnapshot;
  stripe: StripeOrderSnapshot;
  paymentStatus: SnapshotPaymentStatus;
  fulfillmentStatus: SnapshotFulfillmentStatus;
}

export interface CheckoutSessionPayload {
  items: Array<{
    productId: string;
    variantId?: string;
    quantity: number;
  }>;
}
