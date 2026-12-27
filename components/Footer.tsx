"use client";

import { useState } from "react";

const EMAIL = "pougoumraphael@gmail.com";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mailto if clipboard is blocked
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-white/[0.06] px-6 py-20 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 h-64 w-[540px] rounded-full bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-emerald-500/10 blur-[100px]"
      />

      <div className="relative max-w-4xl mx-auto">
        <div className="glass-card spotlight-card rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400" />

          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-cyan-300">
            CONTACT
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
            Discutons de votre prochain projet ou stage.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-8">
            Basé au Québec (Matane), disponible en présentiel ou en télétravail
            pour un stage ou un poste junior : développeur web / 3D, développeur
            de jeux, soutien TI ou technicien réseau.
          </p>

          <div className="flex flex-wrap justify-center gap-3.5">
            <a
              href={`mailto:${EMAIL}`}
              className="btn-primary rounded-xl px-6 py-3 text-sm"
            >
              {EMAIL}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="btn-secondary rounded-xl px-5 py-3 text-sm cursor-pointer"
            >
              {copied ? "Courriel copié ✓" : "Copier le courriel"}
            </button>
            <a
              href="https://github.com/Raphinfo"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary rounded-xl px-6 py-3 text-sm"
            >
              GitHub (@Raphinfo) ↗
            </a>
          </div>
        </div>

        <p className="text-xs text-slate-500 text-center mt-10 font-mono">
          © {new Date().getFullYear()} Raphael Pougoum Deuken · Québec, Canada
        </p>
      </div>
    </footer>
  );
}
