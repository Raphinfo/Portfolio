"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e9c46a]/15 bg-[#0c1018]/85 backdrop-blur-xl">
      {/* Signature 3-color editorial ribbon (Turquoise · Champagne Gold · Ruby) */}
      <div className="tri-ribbon" aria-hidden="true">
        <div className="bg-[#2ec4b6]" />
        <div className="bg-[#e9c46a]" />
        <div className="bg-[#e14d72]" />
      </div>

      <nav
        aria-label="Navigation principale"
        className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3.5 gap-4"
      >
        <Link
          href="/"
          onClick={(e) => {
            setMenuOpen(false);
            if (typeof window !== "undefined" && window.location.pathname === "/") {
              e.preventDefault();
              window.history.replaceState(null, "", "/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          title="Retour à l'accueil (haut de page)"
          className="group inline-flex items-center gap-3 text-base font-bold tracking-tight text-[#f6f1e3]"
        >
          {/* Emplacement Photo de Profil circulaire avec anneau Or Champagne + statut en ligne */}
          <span className="relative inline-flex h-10 w-10 shrink-0 rounded-full p-[2px] bg-gradient-to-br from-[#f2d27d] via-[#e9c46a] to-[#2ec4b6] shadow-lg shadow-[#e9c46a]/20 transition-transform group-hover:scale-105">
            <span className="relative h-full w-full overflow-hidden rounded-full bg-[#141925]">
              <Image
                src="/profile-avatar.svg"
                alt="Photo de profil — Raphael Pougoum Deuken"
                width={40}
                height={40}
                className="h-full w-full object-cover"
                priority
              />
            </span>
            <span
              title="Disponible pour un stage ou poste junior"
              className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0c1018] bg-[#34d399]"
            />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-[#f6f1e3]">Raphael Deuken</span>
            <span className="block text-[10px] font-mono uppercase tracking-widest text-[#e9c46a]">
              TI · Web · 3D
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-5 text-sm font-medium text-[#c9d1e0]">
          <Link href="/#technologies" className="hover:text-[#e9c46a] transition">
            Compétences
          </Link>
          <Link href="/#projects" className="hover:text-[#e9c46a] transition">
            Projets
          </Link>
          <Link href="/#certifications" className="hover:text-[#e9c46a] transition">
            Certifications
          </Link>
          <Link
            href="/projets/ordibench-studio"
            className="rounded-md border border-[#2ec4b6]/45 bg-[#2ec4b6]/10 px-3 py-1 text-xs font-semibold text-[#5ce1d4] hover:border-[#2ec4b6] hover:bg-[#2ec4b6]/20 transition"
          >
            OrdiBench 3D
          </Link>
          <Link
            href="/jeux/samourai"
            className="rounded-md border border-[#e14d72]/45 bg-[#e14d72]/10 px-3 py-1 text-xs font-semibold text-[#f388a3] hover:border-[#e14d72] hover:bg-[#e14d72]/20 transition"
          >
            Jouer (Unity)
          </Link>
          <Link href="/#contact" className="hover:text-[#e9c46a] transition">
            Contact
          </Link>
          <a
            href="https://github.com/Raphinfo"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs"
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
          className="md:hidden btn-secondary rounded-lg px-3 py-2 text-xs font-semibold cursor-pointer"
        >
          {menuOpen ? "Fermer ✕" : "Menu ☰"}
        </button>
      </nav>

      {/* Mobile collapsible menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#e9c46a]/15 bg-[#101521]/95 backdrop-blur-xl px-6 py-4 space-y-2.5 text-sm">
          <Link
            href="/#technologies"
            onClick={() => setMenuOpen(false)}
            className="block py-1.5 text-[#f6f1e3] hover:text-[#e9c46a]"
          >
            Compétences
          </Link>
          <Link
            href="/#projects"
            onClick={() => setMenuOpen(false)}
            className="block py-1.5 text-[#f6f1e3] hover:text-[#e9c46a]"
          >
            Projets
          </Link>
          <Link
            href="/#certifications"
            onClick={() => setMenuOpen(false)}
            className="block py-1.5 text-[#f6f1e3] hover:text-[#e9c46a]"
          >
            Certifications Cisco CCNA
          </Link>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              href="/projets/ordibench-studio"
              onClick={() => setMenuOpen(false)}
              className="rounded-md border border-[#2ec4b6]/45 bg-[#2ec4b6]/10 px-3 py-1.5 text-xs font-semibold text-[#5ce1d4]"
            >
              OrdiBench 3D ▶
            </Link>
            <Link
              href="/jeux/samourai"
              onClick={() => setMenuOpen(false)}
              className="rounded-md border border-[#e14d72]/45 bg-[#e14d72]/10 px-3 py-1.5 text-xs font-semibold text-[#f388a3]"
            >
              Jouer (Unity) ▶
            </Link>
          </div>
          <div className="flex items-center gap-3 pt-2 border-t border-[#e9c46a]/15">
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-primary rounded-lg px-4 py-2 text-xs"
            >
              Me contacter
            </Link>
            <a
              href="https://github.com/Raphinfo"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary rounded-lg px-4 py-2 text-xs"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
