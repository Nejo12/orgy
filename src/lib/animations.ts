/**
 * Shared Framer Motion animation variants
 * Animation Style: Smooth/Elegant
 * - Timing: 300-500ms for primary animations
 * - Easing: cubic-bezier(0.4, 0.0, 0.2, 1) for sophisticated motion
 */

import { Variants } from 'framer-motion';

// Custom easing for smooth, elegant animations
export const smoothEasing = [0.4, 0.0, 0.2, 1] as const;

// Page transition variants
export const pageVariants: Variants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: smoothEasing,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: smoothEasing,
    },
  },
};

// Fade animations
export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: smoothEasing,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: smoothEasing,
    },
  },
};

export const fadeUp: Variants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: smoothEasing,
    },
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: {
      duration: 0.2,
      ease: smoothEasing,
    },
  },
};

// Slide animations
export const slideInFromRight: Variants = {
  initial: {
    x: '100%',
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: smoothEasing,
    },
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: smoothEasing,
    },
  },
};

export const slideInFromLeft: Variants = {
  initial: {
    x: '-100%',
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: smoothEasing,
    },
  },
  exit: {
    x: '-100%',
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: smoothEasing,
    },
  },
};

// Scale animations
export const scaleIn: Variants = {
  initial: {
    scale: 0.9,
    opacity: 0,
  },
  animate: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: smoothEasing,
    },
  },
  exit: {
    scale: 0.95,
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: smoothEasing,
    },
  },
};

export const pulseScale: Variants = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.1, 1],
    transition: {
      duration: 0.5,
      ease: smoothEasing,
    },
  },
};

// Stagger container for animating children with delay
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

// Item animation for use with staggerContainer
export const staggerItem: Variants = {
  initial: {
    opacity: 0,
    y: 10,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: smoothEasing,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.2,
      ease: smoothEasing,
    },
  },
};

// Backdrop overlay animation
export const backdropVariants: Variants = {
  initial: {
    opacity: 0,
    backdropFilter: 'blur(0px)',
  },
  animate: {
    opacity: 1,
    backdropFilter: 'blur(4px)',
    transition: {
      duration: 0.3,
      ease: smoothEasing,
    },
  },
  exit: {
    opacity: 0,
    backdropFilter: 'blur(0px)',
    transition: {
      duration: 0.2,
      ease: smoothEasing,
    },
  },
};

// Button hover/tap animations
export const buttonVariants = {
  hover: {
    scale: 1.02,
    transition: {
      duration: 0.2,
      ease: smoothEasing,
    },
  },
  tap: {
    scale: 0.98,
    transition: {
      duration: 0.1,
      ease: smoothEasing,
    },
  },
};

// Cart badge pulse animation
export const badgePulse: Variants = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.2, 1],
    transition: {
      duration: 0.4,
      ease: smoothEasing,
    },
  },
};

// Success checkmark animation
export const checkmarkVariants: Variants = {
  initial: {
    scale: 0,
    opacity: 0,
  },
  animate: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 15,
    },
  },
};

// Utility function to check if user prefers reduced motion
export const shouldReduceMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Helper to create variants that respect user's motion preferences
export const createResponsiveVariants = (
  variants: Variants
): Variants => {
  if (shouldReduceMotion()) {
    // Return instant transitions if user prefers reduced motion
    return Object.keys(variants).reduce((acc, key) => {
      acc[key] = {
        ...variants[key],
        transition: { duration: 0 },
      };
      return acc;
    }, {} as Variants);
  }
  return variants;
};
