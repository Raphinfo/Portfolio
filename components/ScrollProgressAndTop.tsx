"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressAndTop() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Razor-thin reading progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 shadow-[0_0_12px_rgba(56,189,248,0.75)]"
      />

      {/* Floating back-to-top button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Revenir en haut de la page"
          title="Haut de page"
          className="fixed bottom-5 right-5 z-40 h-11 w-11 rounded-2xl btn-secondary flex items-center justify-center text-cyan-300 shadow-xl shadow-black/50 cursor-pointer"
        >
          ↑
        </button>
      )}
    </>
  );
}
