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
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#2ec4b6] via-[#e9c46a] to-[#e14d72] shadow-[0_0_12px_rgba(233,196,106,0.7)]"
      />

      {/* Floating back-to-top button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Revenir en haut de la page"
          title="Haut de page"
          className="fixed bottom-5 right-5 z-40 h-11 w-11 rounded-xl btn-secondary flex items-center justify-center text-[#e9c46a] shadow-xl shadow-black/50 cursor-pointer"
        >
          ↑
        </button>
      )}
    </>
  );
}
