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
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-[#e9c46a]/15 px-6 pt-20 pb-10 overflow-hidden"
    >
      <div className="relative max-w-4xl mx-auto">
        <div className="glass-card spotlight-card rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[3px] bg-[#e9c46a]" />

          <span className="section-pill">04 · CONTACT</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#f6f1e3] mt-4 mb-4">
            Discutons de votre prochain projet ou stage.
          </h2>
          <p className="text-[#b5bfd1] text-sm sm:text-base max-w-xl mx-auto mb-8">
            Basé au Québec (Matane), disponible en présentiel ou en télétravail
            pour un stage ou un poste junior : développeur web / 3D, développeur
            de jeux, soutien TI ou technicien réseau.
          </p>

          <div className="flex flex-wrap justify-center gap-3.5">
            <a
              href={`mailto:${EMAIL}`}
              className="btn-primary rounded-lg px-6 py-3 text-sm"
            >
              ▸ {EMAIL}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="btn-secondary rounded-lg px-5 py-3 text-sm cursor-pointer"
            >
              {copied ? "Courriel copié ✓" : "Copier le courriel"}
            </button>
            <a
              href="https://github.com/Raphinfo"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary rounded-lg px-6 py-3 text-sm"
            >
              GitHub (@Raphinfo) ↗
            </a>
          </div>
        </div>

        {/* Signature bottom editorial bar with 5 palette dots */}
        <div className="mt-12 pt-5 border-t border-[#e9c46a]/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#9ba5b8] font-mono">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2ec4b6]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#e14d72]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#e9c46a]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#a78bfa]" />
            </span>
            <span>
              RAPHAEL POUGOUM DEUKEN · Techniques de l&apos;informatique ·{" "}
              <a
                href="https://github.com/Raphinfo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2ec4b6] underline hover:text-[#e9c46a] transition"
              >
                GitHub
              </a>
            </span>
          </div>
          <span>© {new Date().getFullYear()} · Québec, Canada</span>
        </div>
      </div>
    </footer>
  );
}
