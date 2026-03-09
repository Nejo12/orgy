/**
 * Order related TypeScript types
 */

import type { CartItem } from './cart';
import type { AddressFormData } from '@/lib/utils/validation';

export interface Order {
  id: string;
  orderNumber: string; // Human-readable order number
  userId?: string; // Null for guest checkouts
  email: string;

  // Items
  items: OrderItem[];

  // Pricing
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  currency: 'EUR';

  // Addresses
  shippingAddress: Address;
  billingAddress: Address;

  // Shipping
  shippingMethod: string;
  trackingNumber?: string;

  // Payment
  paymentMethod: string;
  paymentIntentId?: string; // Stripe payment intent
  paymentStatus: PaymentStatus;

  // Status
  orderStatus: OrderStatus;

  // Timestamps
  createdAt: string;
  updatedAt: string;
  paidAt?: string;
  shippedAt?: string;
  deliveredAt?: string;
  cancelledAt?: string;

  // Notes
  customerNote?: string;
  internalNote?: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  variantId: string;
  name: string;
  slug: string;
  sku: string;
  price: number;
  quantity: number;
  image: string;
  size?: string;
  color?: string;
}

export interface Address {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export type OrderStatus =
  | 'pending'       // Order created, awaiting payment
  | 'processing'    // Payment received, preparing order
  | 'shipped'       // Order shipped
  | 'delivered'     // Order delivered
  | 'cancelled'     // Order cancelled
  | 'refunded';     // Order refunded

export type PaymentStatus =
  | 'pending'       // Awaiting payment
  | 'paid'          // Payment successful
  | 'failed'        // Payment failed
  | 'refunded'      // Payment refunded
  | 'partially_refunded'; // Partial refund

// Order summary for display
export interface OrderSummary {
  id: string;
  orderNumber: string;
  createdAt: string;
  total: number;
  status: OrderStatus;
  itemCount: number;
}

// Create order request
export interface CreateOrderRequest {
  email: string;
  shippingAddress: AddressFormData;
  billingAddress?: AddressFormData;
  shippingMethod: string;
  paymentMethodId: string;
  customerNote?: string;
}

// Order filters for admin
export interface OrderFilters {
  status?: OrderStatus[];
  paymentStatus?: PaymentStatus[];
  startDate?: string;
  endDate?: string;
  search?: string; // Search by order number, email, name
}
