"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Multi-layer GPU-accelerated Parallax Coding Backdrop.
 * - Uses Framer Motion useScroll + useTransform (zero React re-renders on scroll)
 * - Layer 1 (slow): Glowing developer monitors, luminous data waves & binary rain
 * - Layer 2 (medium): Perspective code wall & circuit traces
 * - Layer 3 (fast, wide desktop): Floating translucent IDE / Terminal screen cards
 * - Soft dark center vignette preserves 100% readability for foreground text
 */
export default function ParallaxCodeBackdrop() {
  const { scrollYProgress } = useScroll();

  const slowY = useTransform(scrollYProgress, [0, 1], [0, -130]);
  const midY = useTransform(scrollYProgress, [0, 1], [60, -280]);
  const fastLeftY = useTransform(scrollYProgress, [0, 1], [120, -420]);
  const fastRightY = useTransform(scrollYProgress, [0, 1], [240, -360]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* LAYER 1: Slow deep parallax — Developer Code Screens & Glowing Waves */}
      <motion.div
        style={{ y: slowY }}
        className="absolute -inset-x-8 -top-12 h-[125vh] bg-cover bg-center opacity-55 will-change-transform"
      >
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/backgrounds/hero-code-monitors.svg')",
          }}
        />
      </motion.div>

      {/* LAYER 2: Medium parallax — Perspective Code Wall & Circuit Pathways */}
      <motion.div
        style={{ y: midY }}
        className="absolute -inset-x-6 top-[22vh] h-[135vh] opacity-65 will-change-transform"
      >
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/backgrounds/code-circuit-depth.svg')",
          }}
        />
      </motion.div>

      {/* LAYER 3A: Fast floating glowing IDE screen card (Left outer margin on wide screens) */}
      <motion.div
        style={{ y: fastLeftY }}
        className="hidden 2xl:block absolute left-6 top-[56vh] w-[270px] rounded-xl border border-[#2ec4b6]/35 bg-[#0f1522]/80 p-3.5 shadow-2xl shadow-black/60 backdrop-blur-md opacity-55 -rotate-3 will-change-transform"
      >
        <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-white/10">
          <span className="h-2 w-2 rounded-full bg-[#e14d72]" />
          <span className="h-2 w-2 rounded-full bg-[#e9c46a]" />
          <span className="h-2 w-2 rounded-full bg-[#2ec4b6]" />
          <span className="ml-1.5 text-[10px] font-mono text-[#9ba5b8]">
            compatibility.ts
          </span>
        </div>
        <pre className="text-[10px] leading-relaxed font-mono text-[#d6dbe6] overflow-hidden">
          <code>
            <span className="text-[#e14d72]">if</span> (cpu.socket !== mb.socket){" "}
            {"{\n"}
            {"  "}issues.<span className="text-[#e9c46a]">push</span>({"{\n"}
            {"    "}severity: <span className="text-[#2ec4b6]">&quot;error&quot;</span>,{"\n"}
            {"    "}fix: <span className="text-[#34d399]">suggestBoard</span>(cpu){"\n"}
            {"  }"});{"\n"}
            {"}"}
          </code>
        </pre>
      </motion.div>

      {/* LAYER 3B: Fast floating glowing Terminal screen card (Right outer margin on wide screens) */}
      <motion.div
        style={{ y: fastRightY }}
        className="hidden 2xl:block absolute right-6 top-[68vh] w-[275px] rounded-xl border border-[#e9c46a]/35 bg-[#0f1522]/80 p-3.5 shadow-2xl shadow-black/60 backdrop-blur-md opacity-55 rotate-3 will-change-transform"
      >
        <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-white/10">
          <span className="h-2 w-2 rounded-full bg-[#e14d72]" />
          <span className="h-2 w-2 rounded-full bg-[#e9c46a]" />
          <span className="h-2 w-2 rounded-full bg-[#2ec4b6]" />
          <span className="ml-1.5 text-[10px] font-mono text-[#e9c46a]">
            deploy · vercel-prod
          </span>
        </div>
        <pre className="text-[10px] leading-relaxed font-mono text-[#d6dbe6] overflow-hidden">
          <code>
            <span className="text-[#2ec4b6]">$</span> next build --turbopack{"\n"}
            <span className="text-[#34d399]">✓</span> Compiled in 2.1s{"\n"}
            <span className="text-[#34d399]">✓</span> 7/7 routes static{"\n"}
            <span className="text-[#e9c46a]">▸</span> Live · HTTPS · PWA OK
          </code>
        </pre>
      </motion.div>

      {/* Center Readability Vignette so foreground text stays super crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 50% 42%, rgba(12, 16, 24, 0.56) 0%, rgba(12, 16, 24, 0.78) 65%, rgba(12, 16, 24, 0.92) 100%)",
        }}
      />
    </div>
  );
}
