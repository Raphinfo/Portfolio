"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";

const PROFILE_PHOTO_KEY = "portfolio_profile_photo_v1";
const PROFILE_PHOTO_EVENT = "portfolio-profile-photo-change";
const DEFAULT_AVATAR = "/profile-avatar.svg";

function subscribeProfilePhoto(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PROFILE_PHOTO_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PROFILE_PHOTO_EVENT, callback);
  };
}

function getClientProfilePhoto(): string {
  try {
    const saved = localStorage.getItem(PROFILE_PHOTO_KEY);
    if (saved && saved.startsWith("data:image/")) return saved;
  } catch {
    // ignore storage errors
  }
  return DEFAULT_AVATAR;
}

function getServerProfilePhoto(): string {
  return DEFAULT_AVATAR;
}

/**
 * Center-crops & resizes any chosen image file to a crisp 320x320 JPEG data URL
 * so it stays fast and fits easily in localStorage.
 */
function resizeImageToSquareDataUrl(file: File, size = 320): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read failed"));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("image load failed"));
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("canvas unavailable"));

        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.88));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const avatarSrc = useSyncExternalStore(
    subscribeProfilePhoto,
    getClientProfilePhoto,
    getServerProfilePhoto
  );
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!photoModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPhotoModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [photoModalOpen]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const dataUrl = await resizeImageToSquareDataUrl(file, 320);
      try {
        localStorage.setItem(PROFILE_PHOTO_KEY, dataUrl);
      } catch {
        // ignore quota error
      }
      window.dispatchEvent(new Event(PROFILE_PHOTO_EVENT));
      setStatusMsg("Photo de profil mise à jour ✓");
      window.setTimeout(() => setStatusMsg(null), 2600);
    } catch {
      setStatusMsg("Format d'image non reconnu.");
    }
  };

  const handleResetPhoto = () => {
    try {
      localStorage.removeItem(PROFILE_PHOTO_KEY);
    } catch {
      // ignore
    }
    window.dispatchEvent(new Event(PROFILE_PHOTO_EVENT));
    setStatusMsg("Avatar par défaut rétabli.");
    window.setTimeout(() => setStatusMsg(null), 2200);
  };

  const handleDownloadCropped = () => {
    if (!avatarSrc.startsWith("data:image/")) return;
    const a = document.createElement("a");
    a.href = avatarSrc;
    a.download = "profile.jpg";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const isCustomPhoto = avatarSrc !== DEFAULT_AVATAR;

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
            {/* Bouton Photo de Profil cliquable pour changer sa photo */}
            <button
              type="button"
              onClick={() => setPhotoModalOpen(true)}
              title="Cliquer pour changer la photo de profil"
              aria-label="Changer la photo de profil"
              className="group relative inline-flex h-10 w-10 shrink-0 rounded-full p-[2px] bg-gradient-to-br from-[#f2d27d] via-[#e9c46a] to-[#2ec4b6] shadow-lg shadow-[#e9c46a]/20 transition-transform hover:scale-105 cursor-pointer"
            >
              <span className="relative h-full w-full overflow-hidden rounded-full bg-[#141925]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={avatarSrc}
                  alt="Photo de profil — Raphael Pougoum Deuken"
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-[11px] text-[#f6f1e3]">
                  📷
                </span>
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

      {/* Modale de changement de photo de profil */}
      {photoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo de profil"
          onClick={() => setPhotoModalOpen(false)}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#e9c46a]/45 bg-[#141925] overflow-hidden shadow-2xl"
          >
            <div className="h-[3px] bg-[#e9c46a]" />
            <div className="px-5 py-4 border-b border-[#e9c46a]/15 flex items-center justify-between">
              <div>
                <h2 className="font-display text-base font-bold text-[#f6f1e3]">
                  Photo de profil
                </h2>
                <p className="text-xs text-[#9ba5b8]">
                  Raphael Pougoum Deuken
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPhotoModalOpen(false)}
                className="btn-secondary rounded-lg px-2.5 py-1 text-xs cursor-pointer"
              >
                Fermer ✕
              </button>
            </div>

            <div className="p-6 flex flex-col items-center text-center space-y-4">
              {/* Aperçu agrandi circulaire */}
              <div className="h-32 w-32 rounded-full p-[3px] bg-gradient-to-br from-[#f2d27d] via-[#e9c46a] to-[#2ec4b6] shadow-xl shadow-[#e9c46a]/20">
                <div className="h-full w-full overflow-hidden rounded-full bg-[#0c1018]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={avatarSrc}
                    alt="Aperçu photo de profil"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {statusMsg && (
                <p className="text-xs font-mono text-[#34d399]">{statusMsg}</p>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="flex flex-wrap justify-center gap-2.5 w-full">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="btn-primary rounded-lg px-4 py-2.5 text-sm cursor-pointer"
                >
                  ▸ Choisir une photo (JPG / PNG)
                </button>
                {isCustomPhoto && (
                  <>
                    <button
                      type="button"
                      onClick={handleDownloadCropped}
                      className="btn-secondary rounded-lg px-3.5 py-2.5 text-xs cursor-pointer"
                    >
                      Télécharger recadrée
                    </button>
                    <button
                      type="button"
                      onClick={handleResetPhoto}
                      className="btn-secondary rounded-lg px-3.5 py-2.5 text-xs text-[#f388a3] border-[#e14d72]/40 hover:border-[#e14d72] cursor-pointer"
                    >
                      Réinitialiser
                    </button>
                  </>
                )}
              </div>

              <p className="text-[11px] leading-relaxed text-[#9ba5b8]">
                La photo est recadrée automatiquement en carré et enregistrée
                localement sur votre navigateur. Pour la rendre visible à tous
                les recruteurs sur Vercel, envoyez-la-moi aussi pour que je la
                place dans <code className="text-[#e9c46a]">public/</code>.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
