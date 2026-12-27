"use client";

import React from "react";
import { motion } from "framer-motion";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article";
  layout?: boolean;
}

/**
 * Glassmorphic card with a zero-rerender cursor spotlight glow (CSS custom props).
 */
export default function SpotlightCard({
  children,
  className = "",
  as = "div",
  layout = false,
}: SpotlightCardProps) {
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const Component = as === "article" ? motion.article : motion.div;

  return (
    <Component
      layout={layout}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.32, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      onMouseMove={handleMouseMove}
      className={`glass-card spotlight-card ${className}`}
    >
      {children}
    </Component>
  );
}
