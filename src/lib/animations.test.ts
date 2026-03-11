import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  smoothEasing,
  pageVariants,
  fadeIn,
  fadeUp,
  slideInFromRight,
  slideInFromLeft,
  scaleIn,
  pulseScale,
  staggerContainer,
  staggerItem,
  backdropVariants,
  buttonVariants,
  badgePulse,
  checkmarkVariants,
  shouldReduceMotion,
  createResponsiveVariants,
} from "./animations";

describe("Animation Variants", () => {
  describe("smoothEasing", () => {
    it("should have correct cubic-bezier values", () => {
      expect(smoothEasing).toEqual([0.4, 0.0, 0.2, 1]);
    });
  });

  describe("pageVariants", () => {
    it("should have initial, enter, and exit states", () => {
      expect(pageVariants).toHaveProperty("initial");
      expect(pageVariants).toHaveProperty("enter");
      expect(pageVariants).toHaveProperty("exit");
    });

    it("should use smooth easing", () => {
      expect((pageVariants.enter as any)?.transition).toHaveProperty("ease", smoothEasing);
    });
  });

  describe("fadeIn", () => {
    it("should fade from 0 to 1 opacity", () => {
      expect(fadeIn.initial).toHaveProperty("opacity", 0);
      expect(fadeIn.animate).toHaveProperty("opacity", 1);
    });
  });

  describe("fadeUp", () => {
    it("should include vertical movement", () => {
      expect(fadeUp.initial).toHaveProperty("y", 20);
      expect(fadeUp.animate).toHaveProperty("y", 0);
    });
  });

  describe("slideInFromRight", () => {
    it("should start from 100% x position", () => {
      expect(slideInFromRight.initial).toHaveProperty("x", "100%");
      expect(slideInFromRight.animate).toHaveProperty("x", 0);
    });
  });

  describe("slideInFromLeft", () => {
    it("should start from -100% x position", () => {
      expect(slideInFromLeft.initial).toHaveProperty("x", "-100%");
      expect(slideInFromLeft.animate).toHaveProperty("x", 0);
    });
  });

  describe("scaleIn", () => {
    it("should scale from 0.9 to 1", () => {
      expect(scaleIn.initial).toHaveProperty("scale", 0.9);
      expect(scaleIn.animate).toHaveProperty("scale", 1);
    });
  });

  describe("pulseScale", () => {
    it("should have pulse animation", () => {
      expect(pulseScale.animate).toHaveProperty("scale");
      expect(Array.isArray((pulseScale.animate as any)?.scale)).toBe(true);
    });
  });

  describe("staggerContainer", () => {
    it("should have stagger children configuration", () => {
      expect((staggerContainer.animate as any)?.transition).toHaveProperty("staggerChildren");
      expect((staggerContainer.animate as any)?.transition?.staggerChildren).toBe(0.05);
    });
  });

  describe("staggerItem", () => {
    it("should work with stagger container", () => {
      expect(staggerItem).toHaveProperty("initial");
      expect(staggerItem).toHaveProperty("animate");
      expect(staggerItem).toHaveProperty("exit");
    });
  });

  describe("backdropVariants", () => {
    it("should include backdrop blur", () => {
      expect(backdropVariants.animate).toHaveProperty("backdropFilter", "blur(4px)");
    });
  });

  describe("buttonVariants", () => {
    it("should have hover and tap states", () => {
      expect(buttonVariants).toHaveProperty("hover");
      expect(buttonVariants).toHaveProperty("tap");
    });

    it("should scale up on hover", () => {
      expect(buttonVariants.hover).toHaveProperty("scale", 1.02);
    });

    it("should scale down on tap", () => {
      expect(buttonVariants.tap).toHaveProperty("scale", 0.98);
    });
  });

  describe("badgePulse", () => {
    it("should have pulse scale animation", () => {
      expect(badgePulse.animate).toHaveProperty("scale");
    });
  });

  describe("checkmarkVariants", () => {
    it("should have spring transition", () => {
      expect((checkmarkVariants.animate as any)?.transition).toHaveProperty("type", "spring");
    });
  });

  describe("shouldReduceMotion", () => {
    beforeEach(() => {
      // Reset matchMedia mock
      vi.clearAllMocks();
    });

    it("should return false when matchMedia returns false", () => {
      window.matchMedia = vi.fn().mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      expect(shouldReduceMotion()).toBe(false);
    });

    it("should return true when matchMedia returns true", () => {
      window.matchMedia = vi.fn().mockImplementation((query) => ({
        matches: true,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      expect(shouldReduceMotion()).toBe(true);
    });
  });

  describe("createResponsiveVariants", () => {
    beforeEach(() => {
      vi.clearAllMocks();
    });

    it("should return original variants when motion is not reduced", () => {
      window.matchMedia = vi.fn().mockImplementation(() => ({
        matches: false,
        media: "",
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      const result = createResponsiveVariants(fadeIn);
      expect(result).toEqual(fadeIn);
    });

    it("should set duration to 0 when motion is reduced", () => {
      window.matchMedia = vi.fn().mockImplementation(() => ({
        matches: true,
        media: "",
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      const result = createResponsiveVariants(fadeIn);
      expect((result.animate as any)?.transition).toHaveProperty("duration", 0);
    });
  });
});
