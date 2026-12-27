"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Multi-layer GPU-accelerated Parallax Coding Backdrop.
 * - Uses Framer Motion useScroll + useTransform (zero React re-renders on scroll)
 * - Layer 1 (slow): Crisp developer monitors, glowing waves & binary matrix
 * - Layer 2 (medium): Perspective code wall & circuit traces
 * - Soft center-only readability cushion behind hero text
 * - Layer 3 (fast, desktop, ABOVE cushion): Razor-sharp floating IDE & Terminal windows
 */
export default function ParallaxCodeBackdrop() {
  const { scrollYProgress } = useScroll();

  const slowY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const midY = useTransform(scrollYProgress, [0, 1], [30, -340]);
  const fastLeftY = useTransform(scrollYProgress, [0, 1], [40, -480]);
  const fastRightY = useTransform(scrollYProgress, [0, 1], [150, -410]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* LAYER 1: Slow deep parallax — Developer Code Screens & Glowing Waves */}
      <motion.div
        style={{ y: slowY }}
        className="absolute -inset-x-4 -top-8 h-[126vh] opacity-100 will-change-transform"
      >
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/backgrounds/hero-code-monitors.svg?v=3')",
          }}
        />
      </motion.div>

      {/* LAYER 2: Medium parallax — Perspective Code Wall & Circuit Pathways */}
      <motion.div
        style={{ y: midY }}
        className="absolute -inset-x-4 top-[18vh] h-[138vh] opacity-90 will-change-transform"
      >
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/backgrounds/code-circuit-depth.svg?v=3')",
          }}
        />
      </motion.div>

      {/* Soft CENTER-ONLY readability cushion — keeps central text legible while sides stay razor sharp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 40% 56% at 50% 42%, rgba(12, 16, 24, 0.72) 0%, rgba(12, 16, 24, 0.28) 65%, rgba(12, 16, 24, 0.04) 100%)",
        }}
      />

      {/* LAYER 3A: Razor-sharp floating IDE screen card (Left outer margin, ABOVE cushion) */}
      <motion.div
        style={{ y: fastLeftY }}
        className="hidden xl:block absolute left-5 top-[58vh] w-[285px] rounded-xl border border-[#2ec4b6]/75 bg-[#101726]/95 p-4 shadow-[0_16px_45px_rgba(46,196,182,0.22)] -rotate-2 will-change-transform"
      >
        <div className="flex items-center gap-1.5 pb-2 mb-2.5 border-b border-white/15">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e14d72]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e9c46a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2ec4b6]" />
          <span className="ml-1.5 text-[11px] font-mono font-semibold text-[#5ce1d4]">
            compatibility.ts
          </span>
        </div>
        <pre className="text-[11px] leading-relaxed font-mono text-[#f6f1e3] overflow-hidden">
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

      {/* LAYER 3B: Razor-sharp floating Terminal screen card (Right outer margin, ABOVE cushion) */}
      <motion.div
        style={{ y: fastRightY }}
        className="hidden xl:block absolute right-5 top-[60vh] w-[290px] rounded-xl border border-[#e9c46a]/75 bg-[#101726]/95 p-4 shadow-[0_16px_45px_rgba(233,196,106,0.22)] rotate-2 will-change-transform"
      >
        <div className="flex items-center gap-1.5 pb-2 mb-2.5 border-b border-white/15">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e14d72]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e9c46a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2ec4b6]" />
          <span className="ml-1.5 text-[11px] font-mono font-semibold text-[#e9c46a]">
            deploy · vercel-prod
          </span>
        </div>
        <pre className="text-[11px] leading-relaxed font-mono text-[#f6f1e3] overflow-hidden">
          <code>
            <span className="text-[#2ec4b6]">$</span> next build --turbopack{"\n"}
            <span className="text-[#34d399]">✓</span> Compiled in 2.1s{"\n"}
            <span className="text-[#34d399]">✓</span> 7/7 routes static{"\n"}
            <span className="text-[#e9c46a]">▸</span> Live · HTTPS · PWA OK
          </code>
        </pre>
      </motion.div>
    </div>
  );
}
