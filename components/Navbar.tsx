"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  useEffect(() => {
    if (!profileModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfileModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [profileModalOpen]);

  return (
    <>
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
          <div className="inline-flex items-center gap-3">
            {/* Photo de profil officielle cliquable (ouvre la fiche profil) */}
            <button
              type="button"
              onClick={() => setProfileModalOpen(true)}
              title="Voir le profil de Raphael Pougoum Deuken"
              aria-label="Ouvrir la fiche profil de Raphael Pougoum Deuken"
              className="group relative inline-flex h-10 w-10 shrink-0 rounded-full p-[2px] bg-gradient-to-br from-[#f2d27d] via-[#e9c46a] to-[#2ec4b6] shadow-lg shadow-[#e9c46a]/20 transition-transform hover:scale-105 cursor-pointer"
            >
              <span className="relative h-full w-full overflow-hidden rounded-full bg-[#141925]">
                <Image
                  src="/profile.jpg"
                  alt="Raphael Pougoum Deuken"
                  width={40}
                  height={40}
                  className="h-full w-full object-cover object-top"
                  priority
                />
              </span>
              <span
                title="Disponible pour un stage ou poste junior"
                className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0c1018] bg-[#34d399]"
              />
            </button>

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
              title="Retour à l'accueil"
              className="leading-tight text-base font-bold tracking-tight text-[#f6f1e3] hover:opacity-90 transition"
            >
              <span className="font-display block text-[#f6f1e3]">Raphael Deuken</span>
              <span className="block text-[10px] font-mono uppercase tracking-widest text-[#e9c46a]">
                TI · Web · 3D
              </span>
            </Link>
          </div>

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

      {/* Modale Portrait / Fiche Profil Recruteur */}
      {profileModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Profil de Raphael Pougoum Deuken"
          onClick={() => setProfileModalOpen(false)}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#e9c46a]/45 bg-[#141925] overflow-hidden shadow-2xl"
          >
            <div className="h-[3px] bg-gradient-to-r from-[#2ec4b6] via-[#e9c46a] to-[#e14d72]" />
            <div className="px-5 py-3.5 border-b border-[#e9c46a]/15 flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#e9c46a]">
                Profil · Québec
              </span>
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                className="btn-secondary rounded-lg px-2.5 py-1 text-xs cursor-pointer"
              >
                Fermer ✕
              </button>
            </div>

            <div className="p-6 flex flex-col items-center text-center space-y-4">
              <div className="h-36 w-36 rounded-full p-[3px] bg-gradient-to-br from-[#f2d27d] via-[#e9c46a] to-[#2ec4b6] shadow-xl shadow-[#e9c46a]/20">
                <div className="h-full w-full overflow-hidden rounded-full bg-[#0c1018]">
                  <Image
                    src="/profile.jpg"
                    alt="Raphael Pougoum Deuken"
                    width={256}
                    height={256}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-[#f6f1e3]">
                  Raphael Pougoum Deuken
                </h2>
                <p className="text-xs font-semibold text-[#e9c46a] mt-1">
                  Techniques de l&apos;informatique · Cégep de Matane
                </p>
                <p className="text-xs text-[#b5bfd1] mt-2 leading-relaxed max-w-xs mx-auto">
                  Développeur Web / 3D &amp; Jeux Junior · Soutien TI &amp;
                  Technicien Réseau certifié Cisco CCNA (SRWE &amp; ENSA).
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-2.5 pt-2 w-full">
                <a
                  href="mailto:pougoumraphael@gmail.com"
                  className="btn-primary rounded-lg px-4 py-2 text-xs"
                >
                  ▸ Me contacter par courriel
                </a>
                <a
                  href="https://github.com/Raphinfo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary rounded-lg px-4 py-2 text-xs"
                >
                  GitHub (@Raphinfo) ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
