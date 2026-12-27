"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#05070e]/75 backdrop-blur-xl">
      <nav
        aria-label="Navigation principale"
        className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3.5 gap-4"
      >
        <Link
          href="/"
          className="group inline-flex items-center gap-3 text-base font-bold tracking-tight text-white"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-500 text-xs font-extrabold text-[#040814] shadow-lg shadow-cyan-500/25 transition-transform group-hover:scale-105">
            RD
          </span>
          <div className="leading-tight">
            <span className="font-display block text-white">Raphael Deuken</span>
            <span className="block text-[10px] font-mono uppercase tracking-widest text-cyan-300/80">
              TI · Web · 3D
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-300">
          <Link href="/#technologies" className="hover:text-cyan-300 transition">
            Compétences
          </Link>
          <Link href="/#projects" className="hover:text-cyan-300 transition">
            Projets
          </Link>
          <Link href="/#certifications" className="hover:text-cyan-300 transition">
            Certifications
          </Link>
          <Link
            href="/projets/ordibench-studio"
            className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200 hover:border-cyan-300/60 hover:bg-cyan-400/20 transition"
          >
            OrdiBench 3D
          </Link>
          <Link
            href="/jeux/samourai"
            className="rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs font-semibold text-violet-200 hover:border-violet-300/60 hover:bg-violet-400/20 transition"
          >
            Jouer (Unity)
          </Link>
          <Link href="/#contact" className="hover:text-cyan-300 transition">
            Contact
          </Link>
          <a
            href="https://github.com/Raphinfo"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs"
          >
            GitHub ↗
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="md:hidden btn-secondary rounded-xl px-3 py-2 text-xs font-semibold cursor-pointer"
        >
          {menuOpen ? "Fermer ✕" : "Menu ☰"}
        </button>
      </nav>

      {/* Mobile collapsible menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#070b16]/95 backdrop-blur-xl px-6 py-4 space-y-2.5 text-sm">
          <Link
            href="/#technologies"
            onClick={() => setMenuOpen(false)}
            className="block py-1.5 text-slate-200 hover:text-cyan-300"
          >
            Compétences
          </Link>
          <Link
            href="/#projects"
            onClick={() => setMenuOpen(false)}
            className="block py-1.5 text-slate-200 hover:text-cyan-300"
          >
            Projets
          </Link>
          <Link
            href="/#certifications"
            onClick={() => setMenuOpen(false)}
            className="block py-1.5 text-slate-200 hover:text-cyan-300"
          >
            Certifications Cisco CCNA
          </Link>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              href="/projets/ordibench-studio"
              onClick={() => setMenuOpen(false)}
              className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-200"
            >
              OrdiBench 3D ▶
            </Link>
            <Link
              href="/jeux/samourai"
              onClick={() => setMenuOpen(false)}
              className="rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1.5 text-xs font-semibold text-violet-200"
            >
              Jouer (Unity) ▶
            </Link>
          </div>
          <div className="flex items-center gap-3 pt-2 border-t border-white/[0.08]">
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-primary rounded-xl px-4 py-2 text-xs"
            >
              Me contacter
            </Link>
            <a
              href="https://github.com/Raphinfo"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary rounded-xl px-4 py-2 text-xs"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
