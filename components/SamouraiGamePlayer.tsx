"use client";

import { useRef, useState } from "react";
import Link from "next/link";

export default function SamouraiGamePlayer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Ignore fullscreen rejection if blocked by browser policy
    }
  };

  return (
    <main className="min-h-screen text-slate-100 px-4 sm:px-6 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Barre superieure */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#e9c46a] hover:text-[#f6f1e3] transition mb-2"
            >
              ← Retour au portfolio
            </Link>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#f6f1e3] tracking-tight">
              Samouraï : La Voie du Katana
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Action-plateformer 2D développé sous Unity 6 (C#, URP 2D, Tilemap,
              WebGL) · 3 chapitres · 15 stages · 4 guerriers jouables
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setReloadKey((k) => k + 1)}
              className="btn-secondary rounded-xl px-4 py-2 text-sm cursor-pointer"
            >
              Recharger
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="btn-primary rounded-xl px-4 py-2 text-sm cursor-pointer"
            >
              {isFullscreen ? "Quitter plein écran" : "Plein écran ⛶"}
            </button>
          </div>
        </div>

        {/* Cadre du jeu WebGL 16:9 */}
        <div
          ref={containerRef}
          className="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-800 bg-[#04060d] shadow-2xl shadow-black/60"
        >
          <iframe
            key={reloadKey}
            src="/games/samourai/index.html"
            title="Samouraï : La Voie du Katana - Jeu WebGL Unity"
            className="w-full h-full border-0"
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        </div>

        <p className="text-xs text-slate-400 text-center mt-3">
          Astuce : clique dans la fenêtre du jeu pour activer les contrôles
          clavier et la musique japonaise. Optimisé pour ordinateur (clavier /
          souris).
        </p>

        {/* Fiches Commandes & Details */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <section className="glass-card rounded-xl p-6 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-[3px] bg-[#e14d72]" />
            <h2 className="font-display text-lg font-bold text-[#e9c46a] mb-4">
              Commandes &amp; Mécaniques
            </h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <strong className="text-white">Déplacement :</strong> Flèches
                directionnelles, <code className="text-blue-300">A / D</code> ou{" "}
                <code className="text-blue-300">Q / D</code>
              </li>
              <li>
                <strong className="text-white">Saut :</strong>{" "}
                <code className="text-blue-300">Espace</code>,{" "}
                <code className="text-blue-300">W / Z</code> ou Flèche Haut
              </li>
              <li>
                <strong className="text-white">Combo Katana (3 coups) :</strong>{" "}
                <code className="text-blue-300">J</code> ou Clic Gauche (brise
                les jarres et renvoie les projectiles)
              </li>
              <li>
                <strong className="text-white">
                  Garde &amp; Parade Parfaite :
                </strong>{" "}
                <code className="text-blue-300">K</code> ou Clic Droit (étourdit
                l&apos;ennemi et renvoie flèches, orbes et boules de feu)
              </li>
              <li>
                <strong className="text-white">Dash invincible :</strong>{" "}
                <code className="text-blue-300">Shift Gauche</code> ou{" "}
                <code className="text-blue-300">L</code>
              </li>
              <li>
                <strong className="text-white">Pause / Son :</strong>{" "}
                <code className="text-blue-300">Échap / P</code> ·{" "}
                <code className="text-blue-300">M</code>
              </li>
            </ul>
          </section>

          <section className="glass-card rounded-xl p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-[3px] bg-[#e9c46a]" />
            <div>
              <h2 className="font-display text-lg font-bold text-[#e9c46a] mb-4">
                Architecture &amp; Contenu
              </h2>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <span className="text-emerald-400">✓</span>{" "}
                  <strong>Intro narrative en 4 actes</strong> + sélection de{" "}
                  <strong>4 guerriers jouables</strong> (Kenji, Takeda, Akira,
                  Homura) aux stats et pouvoirs uniques
                </li>
                <li>
                  <span className="text-emerald-400">✓</span>{" "}
                  <strong>3 chapitres (15 stages)</strong> : Vallée de Kyoto,
                  Forêt des Ombres et Citadelle de Sang avec 3 Boss uniques
                </li>
                <li>
                  <span className="text-emerald-400">✓</span>{" "}
                  <strong>Technique Unity 6</strong> : C#, Tilemap 2D, URP 2D
                  Lighting, gestionnaire audio BGM/SFX procédural et sauvegarde{" "}
                  <code>PlayerPrefs</code>
                </li>
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-800 text-xs text-slate-400 space-y-1">
              <p>
                <strong className="text-slate-300">Crédits :</strong>{" "}
                Développement &amp; Game Design par Raphael Pougoum Deuken.
              </p>
              <p>
                Free Music :{" "}
                <a
                  href="https://music.storyinvention.com/en/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  MOMIZizm MUSiC
                </a>{" "}
                · Sprites 2D :{" "}
                <a
                  href="https://craftpix.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  CraftPix
                </a>
                .
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
