"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Heart } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: string) => void;
  onToggleWishlist?: (productId: string) => void;
}

export default function ProductCard({ product, onAddToCart, onToggleWishlist }: ProductCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;

  const totalStock = product.variants?.reduce((sum, v) => sum + v.stock, 0) || 0;
  const isOutOfStock = totalStock === 0 || product.status === "soldout";
  const isLowStock = totalStock > 0 && totalStock <= 5;

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsWishlisted(!isWishlisted);
    onToggleWishlist?.(product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    onAddToCart?.(product.id);
  };

  const slugValue = typeof product.slug === "string" ? product.slug : product.slug.current;
  const activeImage = product.images[imageIndex];
  const activeImageUrl = activeImage?.url || activeImage?.asset?.url;
  const categoryName =
    product.category && !("_ref" in product.category) ? product.category.name : undefined;

  return (
    <Link href={`/produkte/${slugValue}`}>
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.2 }}
        className="group bg-concrete-900 border-concrete-800 relative flex h-full flex-col overflow-hidden border"
      >
        {/* Image Container */}
        <div
          className="bg-concrete-800 relative aspect-square overflow-hidden"
          onMouseEnter={() => product.images.length > 1 && setImageIndex(1)}
          onMouseLeave={() => setImageIndex(0)}
        >
          {activeImageUrl && (
            <Image
              src={activeImageUrl}
              alt={activeImage?.alt || product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
          )}

          {/* Badges */}
          <div className="absolute top-2 left-2 z-10 flex flex-col gap-2">
            {hasDiscount && (
              <span className="bg-street-red text-street-white px-2 py-1 text-xs font-bold uppercase">
                -{discountPercentage}%
              </span>
            )}
            {product.featured && (
              <span className="bg-street-yellow text-street-black px-2 py-1 text-xs font-bold uppercase">
                Featured
              </span>
            )}
            {isLowStock && !isOutOfStock && (
              <span className="bg-street-yellow text-street-black px-2 py-1 text-xs font-bold uppercase">
                Nur {totalStock} übrig
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistToggle}
            className="bg-street-black/80 hover:bg-street-red absolute top-2 right-2 z-10 p-2 transition-colors"
            aria-label="Zur Wunschliste hinzufügen"
          >
            <Heart
              size={20}
              className={isWishlisted ? "fill-street-red text-street-red" : "text-street-white"}
            />
          </button>

          {/* Out of Stock Overlay */}
          {isOutOfStock && (
            <div className="bg-street-black/80 absolute inset-0 z-10 flex items-center justify-center">
              <span className="text-street-white font-bebas text-2xl uppercase">Ausverkauft</span>
            </div>
          )}

          {/* Quick Add to Cart - Shows on hover */}
          {!isOutOfStock && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileHover={{ opacity: 1, y: 0 }}
              className="absolute right-0 bottom-0 left-0 p-4 opacity-0 transition-opacity group-hover:opacity-100"
            >
              <Button variant="primary" size="sm" className="w-full" onClick={handleAddToCart}>
                <ShoppingCart size={16} className="mr-2" />
                In den Warenkorb
              </Button>
            </motion.div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-1 flex-col p-4">
          {/* Category */}
          {categoryName && (
            <span className="text-concrete-400 mb-1 text-xs tracking-wider uppercase">
              {categoryName}
            </span>
          )}

          {/* Product Name */}
          <h3 className="font-bebas text-street-white group-hover:text-street-red mb-2 line-clamp-2 text-xl transition-colors">
            {product.name}
          </h3>

          {/* Short Description */}
          {product.shortDescription && (
            <p className="text-concrete-400 mb-3 line-clamp-2 flex-1 text-sm">
              {product.shortDescription}
            </p>
          )}

          {/* Price */}
          <div className="mt-auto flex items-center gap-2">
            <span className="text-street-white text-lg font-bold">
              {formatPrice(product.price)}
            </span>
            {hasDiscount && (
              <span className="text-concrete-500 text-sm line-through">
                {formatPrice(product.compareAtPrice!)}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
