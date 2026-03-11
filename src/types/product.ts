/**
 * Product related TypeScript types
 */

export interface Product {
  _id: string;
  _type: string;
  _createdAt: string;
  _updatedAt: string;
  _rev: string;
  id: string; // For backward compatibility
  name: string;
  slug: string | { current: string; _type: "slug" };
  description?: string;
  shortDescription?: string;
  price: number;
  compareAtPrice?: number; // Original price for discounts
  images: ProductImage[];
  category?: Category | { _ref: string; _type: "reference" };
  variants?: ProductVariant[];
  featured: boolean;
  status: "active" | "draft" | "soldout";
  tags?: string[];
  seo?: SEO;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductImage {
  _key?: string;
  _type?: "image";
  asset?: {
    _ref: string;
    _type: "reference";
    url?: string;
  };
  url?: string; // For backward compatibility
  alt?: string;
  width?: number;
  height?: number;
  lqip?: string; // Low quality image placeholder
}

export interface ProductVariant {
  _key?: string;
  id?: string; // For backward compatibility
  sku?: string;
  size?: string;
  color?: string;
  stock: number;
  price?: number; // Override product price if needed
  barcode?: string;
}

export interface Category {
  _id?: string;
  _type?: "category";
  id: string;
  name: string;
  slug: string | { current: string; _type: "slug" };
  description?: string;
  image?: ProductImage;
  parent?: {
    _ref?: string;
    _type?: "reference";
    id?: string;
    name?: string;
    slug?: string;
  };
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
