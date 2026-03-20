"use client";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ImageOff } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { AddToCartButton } from "@/components/cart";
import { useState } from "react";
import { smoothEasing } from "@/lib/animations";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: string) => void;
  onToggleWishlist?: (productId: string) => void;
}

export default function ProductCard({ product, onAddToCart, onToggleWishlist }: ProductCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const images = product.images ?? [];
  const prefersReducedMotion = useReducedMotion();

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;

  const hasVariantStock = Boolean(product.variants && product.variants.length > 0);
  const totalStock = hasVariantStock
    ? product.variants!.reduce((sum, variant) => sum + Math.max(0, variant.stock ?? 0), 0)
    : null;
  const isOutOfStock = product.status === "soldout" || (hasVariantStock && (totalStock ?? 0) <= 0);
  const isLowStock =
    hasVariantStock && !isOutOfStock && totalStock !== null && totalStock > 0 && totalStock <= 5;

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsWishlisted(!isWishlisted);
    onToggleWishlist?.(product.id);
  };

  const slugValue = typeof product.slug === "string" ? product.slug : product.slug.current;
  const activeImage = images[imageIndex];
  const activeImageUrl = activeImage?.url || activeImage?.asset?.url || null;
  const categoryName =
    product.category && !("_ref" in product.category) && product.category.name
      ? product.category.name
      : "Unkategorisiert";
  const description =
    typeof product.shortDescription === "string" && product.shortDescription.trim().length > 0
      ? product.shortDescription
      : "Keine Beschreibung verfügbar.";

  const revealMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18, scale: 0.995 },
        whileInView: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.45, ease: smoothEasing },
        },
        viewport: { once: true, amount: 0.2 },
      };

  return (
    <Link href={`/produkte/${slugValue}`}>
      <motion.div
        {...revealMotionProps}
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.2 }}
        className="group bg-concrete-900 border-concrete-800 relative flex h-full flex-col overflow-hidden border"
      >
        {/* Image Container */}
        <div
          className="bg-concrete-800 relative aspect-square overflow-hidden"
          onMouseEnter={() => images.length > 1 && setImageIndex(1)}
          onMouseLeave={() => setImageIndex(0)}
        >
          {activeImageUrl ? (
            <Image
              src={activeImageUrl}
              alt={activeImage?.alt || product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
          ) : (
            <div className="text-concrete-500 absolute inset-0 flex flex-col items-center justify-center gap-2">
              <ImageOff size={28} aria-hidden="true" />
              <span className="text-xs uppercase">Kein Bild verfugbar</span>
            </div>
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
            {isLowStock && !isOutOfStock && totalStock !== null && (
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
              <AddToCartButton
                product={product}
                size="sm"
                className="w-full"
                onAdded={() => onAddToCart?.(product.id)}
              />
            </motion.div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-1 flex-col p-4">
          {/* Category */}
          <span className="text-concrete-400 mb-1 text-xs tracking-wider uppercase">
            {categoryName}
          </span>

          {/* Product Name */}
          <h3 className="font-bebas text-street-white group-hover:text-street-red mb-2 line-clamp-2 text-xl transition-colors">
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="text-concrete-400 mb-3 line-clamp-2 min-h-10 flex-1 text-sm">
            {description}
          </p>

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
