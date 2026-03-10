/**
 * Product related TypeScript types
 */

export interface Product {
  id: string;
  name: string;
  slug: { current: string } | string; // Sanity returns {current: string}, but we can normalize to string
  description: string;
  shortDescription?: string;
  price: number;
  compareAtPrice?: number; // Original price for discounts
  images: ProductImage[];
  category: Category;
  variants: ProductVariant[];
  featured: boolean;
  status: "active" | "draft" | "soldout";
  tags?: string[];
  seo?: SEO;
  createdAt: string;
  updatedAt: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  width: number;
  height: number;
  lqip?: string; // Low quality image placeholder
}

export interface ProductVariant {
  id: string;
  sku: string;
  size?: string;
  color?: string;
  stock: number;
  price?: number; // Override product price if needed
  barcode?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: ProductImage;
  parent?: string;
  order?: number;
}

export interface SEO {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
}

// Filter and sort options
export type ProductSortOption =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "name-desc"
  | "bestseller";

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  tags?: string[];
  inStock?: boolean;
  onSale?: boolean;
}

export interface ProductListingParams {
  page?: number;
  limit?: number;
  sort?: ProductSortOption;
  filters?: ProductFilters;
  search?: string;
}

// Product card props (for components)
export interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact" | "featured";
  showQuickView?: boolean;
  onAddToCart?: (productId: string, variantId: string) => void;
  onToggleWishlist?: (productId: string) => void;
}
