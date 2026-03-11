import type { Transition, Variants } from "framer-motion";

export const getCartTransition = (
  duration: number,
  reducedMotion: boolean = false
): Transition => ({
  duration: reducedMotion ? 0 : duration,
  ease: "easeOut",
});

export const cartDrawerBackdropVariants: Variants = {
  closed: { opacity: 0 },
  open: { opacity: 1 },
};

export const cartDrawerPanelVariants: Variants = {
  closed: { x: "100%" },
  open: { x: 0 },
};

export const cartBadgeVariants: Variants = {
  initial: { scale: 0.8, opacity: 0 },
  animate: { scale: [1, 1.15, 1], opacity: 1 },
  exit: { scale: 0.8, opacity: 0 },
};

export const addToCartFeedbackVariants: Variants = {
  initial: { scale: 1 },
  animate: { scale: [1, 1.02, 1] },
};
