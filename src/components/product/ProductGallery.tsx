"use client";
import { useReducedMotionSafe as useReducedMotion } from "@/lib/hooks";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { ProductImage } from "@/types";
import { smoothEasing } from "@/lib/animations";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const selectedImage = images[selectedIndex];
  const selectedImageUrl = selectedImage?.url || selectedImage?.asset?.url;
  const prefersReducedMotion = useReducedMotion();

  const handlePrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (images.length === 0) {
    return (
      <div className="bg-concrete-800 flex aspect-square items-center justify-center">
        <p className="text-concrete-500">Kein Bild verfügbar</p>
      </div>
    );
  }

  const revealMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14, scale: 0.995 },
        whileInView: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.45, ease: smoothEasing },
        },
        viewport: { once: true, amount: 0.2 },
      };

  return (
    <motion.div {...revealMotionProps} className="space-y-4">
      {/* Main Image */}
      <div className="bg-concrete-800 group relative aspect-square overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative h-full w-full"
          >
            {selectedImageUrl ? (
              <Image
                src={selectedImageUrl}
                alt={selectedImage?.alt || `${productName} - Bild ${selectedIndex + 1}`}
                fill
                className={`object-cover transition-transform duration-300 ${
                  isZoomed ? "scale-150 cursor-zoom-out" : "cursor-zoom-in"
                }`}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={selectedIndex === 0}
                onClick={() => setIsZoomed(!isZoomed)}
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <p className="text-concrete-500 text-sm">Kein Bild verfügbar</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              className="bg-street-black/80 text-street-white hover:bg-street-red absolute top-1/2 left-4 -translate-y-1/2 p-2 opacity-0 transition-opacity group-hover:opacity-100"
              aria-label="Vorheriges Bild"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={handleNext}
              className="bg-street-black/80 text-street-white hover:bg-street-red absolute top-1/2 right-4 -translate-y-1/2 p-2 opacity-0 transition-opacity group-hover:opacity-100"
              aria-label="Nächstes Bild"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}

        {/* Zoom Indicator */}
        <div className="bg-street-black/80 text-street-white absolute top-4 right-4 p-2 opacity-0 transition-opacity group-hover:opacity-100">
          <ZoomIn size={20} />
        </div>

        {/* Image Counter */}
        {images.length > 1 && (
          <div className="bg-street-black/80 text-street-white absolute right-4 bottom-4 px-3 py-1 text-sm font-bold">
            {selectedIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2 md:grid-cols-6">
          {images.map((image, index) => {
            const thumbnailUrl = image.url || image.asset?.url;

            return (
              <button
                key={index}
                onClick={() => setSelectedIndex(index)}
                className={`relative aspect-square overflow-hidden border-2 transition-all ${
                  selectedIndex === index
                    ? "border-street-red"
                    : "border-concrete-700 hover:border-concrete-500"
                }`}
              >
                {thumbnailUrl ? (
                  <Image
                    src={thumbnailUrl}
                    alt={image.alt || `${productName} - Miniaturansicht ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 25vw, 100px"
                  />
                ) : (
                  <div className="bg-concrete-800 h-full w-full" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
