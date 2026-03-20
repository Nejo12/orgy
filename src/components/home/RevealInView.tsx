"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotionSafe } from "@/lib/hooks";

interface RevealInViewProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  amount?: number;
}

const directionOffset: Record<
  NonNullable<RevealInViewProps["direction"]>,
  { x?: number; y?: number }
> = {
  up: { y: 28 },
  down: { y: -28 },
  left: { x: 28 },
  right: { x: -28 },
};

export default function RevealInView({
  children,
  className,
  delay = 0,
  direction = "up",
  amount = 0.18,
}: RevealInViewProps) {
  const reduced = useReducedMotionSafe();
  const offset = directionOffset[direction];

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, scale: 0.985, filter: "blur(10px)", ...offset }}
      whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)", x: 0, y: 0 }}
      viewport={{ once: true, amount, margin: "0px 0px -10% 0px" }}
      transition={{
        duration: reduced ? 0 : 0.75,
        delay: reduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
