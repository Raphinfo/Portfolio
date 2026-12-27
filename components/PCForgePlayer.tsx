"use client";

import { useRef, useState } from "react";
import Link from "next/link";

export default function PCForgePlayer() {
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
    <main className="min-h-screen bg-[#060913] text-slate-100 px-4 sm:px-6 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Barre supérieure */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition mb-2"
            >
              ← Retour au portfolio
            </Link>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              PCForge Studio — Simulateur 3D &amp; Atelier Technicien PC
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              React 18 · TypeScript · Three.js / React Three Fiber · Zustand ·
              Tailwind CSS · PWA Hors-Ligne
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setReloadKey((k) => k + 1)}
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-200 hover:border-slate-500 hover:text-white transition cursor-pointer"
            >
              Recharger
            </button>
            <a
              href="/apps/pcforge-studio/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-300 hover:bg-amber-500/20 transition"
            >
              Plein onglet / Installer PWA ↗
            </a>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 transition shadow-md shadow-blue-600/25 cursor-pointer"
            >
              {isFullscreen ? "Quitter plein écran" : "Plein écran ⛶"}
            </button>
          </div>
        </div>

        {/* Cadre de l'application 3D */}
        <div
          ref={containerRef}
          className="relative w-full h-[76vh] min-h-[620px] rounded-2xl overflow-hidden border border-slate-800 bg-[#0a0a0d] shadow-2xl shadow-black/60"
        >
          <iframe
            key={reloadKey}
            src="/apps/pcforge-studio/index.html"
            title="PCForge Studio — Simulateur 3D de montage et diagnostic PC"
            className="w-full h-full border-0"
            allow="autoplay; fullscreen; clipboard-write"
            allowFullScreen
          />
        </div>

        <p className="text-xs text-slate-400 text-center mt-3">
          Astuce : utilisez le clic gauche pour pivoter autour du boîtier 3D, la
          molette pour zoomer, et le bouton « Plein écran » pour profiter de
          tous les panneaux (Guidé, Missions de dépannage, Devis PDF, Diag PC
          Réel et Atelier Pro).
        </p>

        {/* Fiches Fonctionnalités & Architecture */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-bold text-amber-300 mb-4">
              Modules Technicien &amp; Simulation 3D
            </h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <span className="text-emerald-400">✓</span>{" "}
                <strong className="text-white">Atelier 3D interactif :</strong>{" "}
                montage guidé en 12 étapes, vue éclatée, flux d&apos;air animé,
                8 vis Phillips animées, câblage gainé, écran LCD AIO temps réel
                et 4 thèmes studio
              </li>
              <li>
                <span className="text-emerald-400">✓</span>{" "}
                <strong className="text-white">
                  Moteur de compatibilité &amp; POST/BIOS :
                </strong>{" "}
                détection automatique socket, DDR4/DDR5, longueur GPU, puissance
                PSU, pâte thermique, LEDs EZ-Debug et correctifs en 1 clic
              </li>
              <li>
                <span className="text-emerald-400">✓</span>{" "}
                <strong className="text-white">
                  Devis Client PDF &amp; Marge privée :
                </strong>{" "}
                catalogue 50+ références réelles ($ CAD / EUR / USD), calculateur
                de rentabilité technicien masqué à l&apos;impression, TPS/TVQ
                Québec et liens marchands directs
              </li>
              <li>
                <span className="text-emerald-400">✓</span>{" "}
                <strong className="text-white">
                  Diagnostic PC Réel &amp; Réseau :
                </strong>{" "}
                analyse de symptômes, codes Q-Code/BSOD et génération de scripts
                USB Windows (<code>.bat</code>) et Linux (<code>.sh</code>) avec
                diagnostic matériel + Internet/DNS/Latence
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-bold text-blue-300 mb-4">
                Suite Atelier Pro &amp; Architecture
              </h2>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <span className="text-emerald-400">✓</span>{" "}
                  <strong className="text-white">
                    Mini-CRM Dossiers Clients :
                  </strong>{" "}
                  suivi des statuts (Devis → Commande → Montage → Prêt → Livré)
                  et rechargement de la config 3D client en 1 clic
                </li>
                <li>
                  <span className="text-emerald-400">✓</span>{" "}
                  <strong className="text-white">
                    Checklist Qualité &amp; Livraison PDF :
                  </strong>{" "}
                  12 points de contrôle atelier, relevé stress-test CPU/GPU °C,
                  garantie et certificat imprimable
                </li>
                <li>
                  <span className="text-emerald-400">✓</span>{" "}
                  <strong className="text-white">
                    Assistant Upgrade PC Existant :
                  </strong>{" "}
                  import de rapport diagnostic USB JSON et plan d&apos;upgrade
                  classé par retour sur investissement (ROI)
                </li>
                <li>
                  <span className="text-emerald-400">✓</span>{" "}
                  <strong className="text-white">
                    PWA Hors-Ligne &amp; Mises à jour :
                  </strong>{" "}
                  Service Worker, plugin d&apos;installation navigateur 1 clic,
                  backup/restauration JSON complète et notifications de mise à
                  jour
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-800">
              {[
                "React 18",
                "TypeScript",
                "Three.js / R3F",
                "Zustand",
                "Tailwind CSS",
                "Vite 6",
                "PWA Hors-Ligne",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-700/80 bg-slate-950/60 px-2.5 py-1 text-xs text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
