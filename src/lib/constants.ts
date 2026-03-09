/**
 * Application-wide constants
 */

// Site information
export const SITE_NAME = 'Streetshop.at';
export const SITE_DESCRIPTION = 'Official Streetwear Shop von King Orgasmus';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://streetshop.at';

// Contact information
export const CONTACT_EMAIL = 'info@streetshop.at';
export const SUPPORT_EMAIL = 'support@streetshop.at';

// Social media
export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/streetshop.at',
  facebook: 'https://facebook.com/streetshop.at',
  youtube: 'https://youtube.com/@streetshop',
  twitter: 'https://twitter.com/streetshop_at',
} as const;

// Shipping
export const FREE_SHIPPING_THRESHOLD = 50; // EUR
export const STANDARD_SHIPPING_COST = 4.99; // EUR
export const EXPRESS_SHIPPING_COST = 9.99; // EUR

export const SHIPPING_METHODS = [
  {
    id: 'standard',
    name: 'Standard Versand',
    description: '3-5 Werktage',
    price: STANDARD_SHIPPING_COST,
    freeThreshold: FREE_SHIPPING_THRESHOLD,
  },
  {
    id: 'express',
    name: 'Express Versand',
    description: '1-2 Werktage',
    price: EXPRESS_SHIPPING_COST,
  },
] as const;

// Tax
export const VAT_RATE = 0.20; // 20% Austrian VAT

// Currency
export const CURRENCY = 'EUR';
export const LOCALE = 'de-AT';

// Pagination
export const PRODUCTS_PER_PAGE = 12;
export const ORDERS_PER_PAGE = 10;
export const REVIEWS_PER_PAGE = 5;

// Product categories
export const CATEGORIES = [
  { id: 'bekleidung', name: 'Bekleidung', slug: 'bekleidung' },
  { id: 'caps', name: 'Caps & Mützen', slug: 'caps' },
  { id: 'musik', name: 'Musik', slug: 'musik' },
  { id: 'filme', name: 'Filme', slug: 'filme' },
  { id: 'accessoires', name: 'Accessoires', slug: 'accessoires' },
] as const;

// Sizes
export const SIZES = {
  clothing: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
  caps: ['One Size', 'S/M', 'L/XL'],
} as const;

// Colors (street culture palette)
export const COLORS = [
  { name: 'Schwarz', hex: '#0A0A0A' },
  { name: 'Weiß', hex: '#FAFAFA' },
  { name: 'Rot', hex: '#E31E24' },
  { name: 'Gelb', hex: '#FFC600' },
  { name: 'Grau', hex: '#666666' },
  { name: 'Lila', hex: '#9333EA' },
  { name: 'Grün', hex: '#10B981' },
] as const;

// Order statuses with German labels
export const ORDER_STATUS_LABELS = {
  pending: 'Ausstehend',
  processing: 'In Bearbeitung',
  shipped: 'Versendet',
  delivered: 'Zugestellt',
  cancelled: 'Storniert',
  refunded: 'Rückerstattet',
} as const;

// Payment statuses with German labels
export const PAYMENT_STATUS_LABELS = {
  pending: 'Ausstehend',
  paid: 'Bezahlt',
  failed: 'Fehlgeschlagen',
  refunded: 'Rückerstattet',
  partially_refunded: 'Teilweise Rückerstattet',
} as const;

// Image sizes
export const IMAGE_SIZES = {
  thumbnail: { width: 150, height: 150 },
  small: { width: 300, height: 300 },
  medium: { width: 600, height: 600 },
  large: { width: 1200, height: 1200 },
  hero: { width: 1920, height: 1080 },
} as const;

// API rate limiting
export const RATE_LIMIT = {
  window: 60 * 1000, // 1 minute
  max: 100, // 100 requests per minute
} as const;

// Session
export const SESSION_DURATION = 30 * 24 * 60 * 60; // 30 days in seconds

// Newsletter discount
export const NEWSLETTER_DISCOUNT_PERCENTAGE = 10;

// Stock thresholds
export const LOW_STOCK_THRESHOLD = 5;
export const OUT_OF_STOCK_THRESHOLD = 0;

// Review rating range
export const MIN_RATING = 1;
export const MAX_RATING = 5;

// Meta tags
export const DEFAULT_OG_IMAGE = '/og-image.jpg';
export const TWITTER_HANDLE = '@streetshop_at';
