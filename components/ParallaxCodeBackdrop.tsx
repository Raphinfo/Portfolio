"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Clean 2-layer GPU-accelerated Parallax Coding Backdrop.
 * - Layer 1 (slow): 2 crisp angled developer monitors (left & right), binary edge glow & data waves
 * - Layer 2 (medium): Pure luminous circuit & wave curves (zero overlapping text!)
 * - Soft center-only cushion keeps foreground portfolio text 100% legible
 */
export default function ParallaxCodeBackdrop() {
  const { scrollYProgress } = useScroll();

  const slowY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const midY = useTransform(scrollYProgress, [0, 1], [40, -300]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* LAYER 1: Slow deep parallax — 2 Clean Developer Code Screens & Glowing Waves */}
      <motion.div
        style={{ y: slowY }}
        className="absolute -inset-x-4 -top-8 h-[126vh] opacity-85 will-change-transform"
      >
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/backgrounds/hero-code-monitors.svg?v=4')",
          }}
        />
      </motion.div>

      {/* LAYER 2: Medium parallax — Pure Luminous Circuit & Wave Curves (no overlapping code) */}
      <motion.div
        style={{ y: midY }}
        className="absolute -inset-x-4 top-[22vh] h-[135vh] opacity-75 will-change-transform"
      >
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/backgrounds/code-circuit-depth.svg?v=4')",
          }}
        />
      </motion.div>

      {/* Soft center-only readability cushion */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 60% at 50% 42%, rgba(12, 16, 24, 0.72) 0%, rgba(12, 16, 24, 0.34) 68%, rgba(12, 16, 24, 0.16) 100%)",
        }}
      />
    </div>
  );
}
