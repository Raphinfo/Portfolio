"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Calm, refined 2-layer GPU-accelerated Parallax Backdrop.
 * - Layer 1 (slow): Left code block + Right open laptop (PC portable ouvert) + soft wave
 * - Layer 2 (medium): Gentle parallax wave & floating nodes
 * - Balanced dimness so foreground content always leads effortlessly
 */
export default function ParallaxCodeBackdrop() {
  const { scrollYProgress } = useScroll();

  const slowY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const midY = useTransform(scrollYProgress, [0, 1], [40, -280]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* LAYER 1: Slow parallax — Left Code Block + Right Open Laptop */}
      <motion.div
        style={{ y: slowY }}
        className="absolute -inset-x-4 -top-8 h-[126vh] opacity-65 will-change-transform"
      >
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/backgrounds/hero-code-monitors.svg?v=5')",
          }}
        />
      </motion.div>

      {/* LAYER 2: Medium parallax — Single Gentle Wave & Nodes */}
      <motion.div
        style={{ y: midY }}
        className="absolute -inset-x-4 top-[22vh] h-[135vh] opacity-55 will-change-transform"
      >
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/backgrounds/code-circuit-depth.svg?v=5')",
          }}
        />
      </motion.div>

      {/* Soft readability veil (slightly dimmer overall, keeping both sides subtly visible) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 62% at 50% 42%, rgba(12, 16, 24, 0.78) 0%, rgba(12, 16, 24, 0.48) 70%, rgba(12, 16, 24, 0.34) 100%)",
        }}
      />
    </div>
  );
}
