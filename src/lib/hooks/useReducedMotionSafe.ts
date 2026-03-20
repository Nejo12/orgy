"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Hydration-safe wrapper around framer-motion's useReducedMotion.
 *
 * useReducedMotion() returns `null` on the server and a boolean on the client.
 * Using it directly in conditional JSX (initial, animate, variants, etc.) causes
 * React hydration mismatches. This hook always returns `false` on the first render
 * (matching the server), then switches to the real OS preference after mount.
 */
export function useReducedMotionSafe(): boolean {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Before hydration completes, treat as "no preference" (animations on).
  // This matches what the server renders, preventing the mismatch.
  if (!mounted) return false;

  return prefersReduced ?? false;
}
