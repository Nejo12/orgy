"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSlide {
  image: {
    url: string;
    alt: string;
  };
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
}

interface HeroSliderProps {
  slides: HeroSlide[];
  autoplayInterval?: number;
}

export default function HeroSlider({ slides, autoplayInterval = 5000 }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, autoplayInterval);

    return () => clearInterval(interval);
  }, [slides.length, autoplayInterval]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  if (!slides || slides.length === 0) {
    return null;
  }

  const currentSlide = slides[currentIndex];

  return (
    <section className="bg-street-black relative h-[70vh] min-h-[500px] overflow-hidden md:h-[80vh]">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src={currentSlide.image.url}
              alt={currentSlide.image.alt}
              fill
              className="object-cover"
              sizes="100vw"
              priority={currentIndex === 0}
            />
            {/* Overlay */}
            <div className="from-street-black/80 via-street-black/50 absolute inset-0 bg-gradient-to-r to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-10 container mx-auto flex h-full items-center px-4">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="max-w-2xl"
            >
              <h1 className="font-bebas text-street-white mb-6 text-6xl leading-none uppercase md:text-8xl">
                {currentSlide.title}
              </h1>
              {currentSlide.subtitle && (
                <p className="text-concrete-300 mb-8 text-xl md:text-2xl">
                  {currentSlide.subtitle}
                </p>
              )}
              {currentSlide.ctaText && currentSlide.ctaLink && (
                <Link
                  href={currentSlide.ctaLink}
                  className="bg-street-red hover:bg-street-red/90 text-street-white inline-block px-8 py-4 font-bold uppercase transition-colors"
                >
                  {currentSlide.ctaText}
                </Link>
              )}
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      {slides.length > 1 && (
        <>
          {/* Arrow Buttons */}
          <button
            onClick={handlePrevious}
            className="hover:bg-street-red/80 bg-street-black/50 absolute top-1/2 left-4 z-20 -translate-y-1/2 p-3 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft size={32} className="text-street-white" />
          </button>
          <button
            onClick={handleNext}
            className="hover:bg-street-red/80 bg-street-black/50 absolute top-1/2 right-4 z-20 -translate-y-1/2 p-3 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight size={32} className="text-street-white" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute right-0 bottom-8 left-0 z-20 flex justify-center gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 transition-all ${
                  index === currentIndex
                    ? "bg-street-red w-8"
                    : "bg-street-white/50 hover:bg-street-white w-2"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}

      {/* Diagonal Accent */}
      <div className="diagonal-slash bg-street-red absolute right-0 bottom-0 h-32 w-32 opacity-20" />
    </section>
  );
}
