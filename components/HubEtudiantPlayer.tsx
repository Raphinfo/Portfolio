"use client";

import { useState } from "react";
import Link from "next/link";

const ROUTES = [
  { id: "home", label: "Accueil", icon: "🏠", path: "/apps/hub-etudiant-ti/index.html" },
  { id: "horaire", label: "Horaire", icon: "📚", path: "/apps/hub-etudiant-ti/horaire.html" },
  { id: "travaux", label: "Travaux", icon: "📝", path: "/apps/hub-etudiant-ti/travaux.html" },
  { id: "examens", label: "Examens", icon: "📅", path: "/apps/hub-etudiant-ti/examens.html" },
  { id: "moyenne", label: "Moyenne", icon: "🎯", path: "/apps/hub-etudiant-ti/moyenne.html" },
] as const;

export default function HubEtudiantPlayer() {
  const [activePath, setActivePath] = useState<string>(ROUTES[0].path);
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <main className="min-h-screen text-slate-100 px-4 sm:px-6 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Barre supérieure */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition mb-2"
            >
              ← Retour au portfolio
            </Link>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Hub Étudiant TI — Démo Mobile Interactive
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              React Native · Expo Router · TypeScript · AsyncStorage · Exporté
              en Web interactif
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setReloadKey((k) => k + 1)}
              className="btn-secondary rounded-xl px-4 py-2 text-sm cursor-pointer"
            >
              Recharger
            </button>
            <a
              href="/apps/hub-etudiant-ti/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary rounded-xl px-4 py-2 text-sm"
            >
              Ouvrir en plein onglet ↗
            </a>
            <a
              href="https://github.com/Raphinfo/hub-etudiant-ti"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary rounded-xl px-4 py-2 text-sm"
            >
              Code GitHub ↗
            </a>
          </div>
        </div>

        {/* Mise en page : Simulateur Smartphone + Détails */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Cadre Smartphone réaliste */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[390px] rounded-[2.6rem] border-[6px] border-slate-800 bg-[#0b0e17] p-2.5 shadow-[0_24px_70px_-15px_rgba(6,182,212,0.28)]">
              {/* Encoche / Barre de statut */}
              <div className="flex items-center justify-between px-5 py-2 text-[11px] font-mono text-slate-400">
                <span>9:41</span>
                <div className="h-4 w-24 rounded-full bg-black border border-slate-800" />
                <span>5G · 100%</span>
              </div>

              {/* Écran de l'application React Native Web */}
              <div className="w-full h-[610px] rounded-[1.85rem] overflow-hidden bg-[#111] border border-white/10">
                <iframe
                  key={`${activePath}-${reloadKey}`}
                  src={activePath}
                  title="Hub Étudiant TI — Application Mobile Expo"
                  className="w-full h-full border-0"
                />
              </div>

              {/* Barre de raccourcis rapides du téléphone */}
              <div className="mt-2.5 grid grid-cols-5 gap-1 px-1">
                {ROUTES.map((route) => {
                  const active = activePath === route.path;
                  return (
                    <button
                      key={route.id}
                      type="button"
                      onClick={() => setActivePath(route.path)}
                      className={`rounded-xl py-1.5 px-1 text-[10px] font-semibold transition flex flex-col items-center gap-0.5 cursor-pointer ${
                        active
                          ? "bg-cyan-400/20 text-cyan-200 border border-cyan-400/40"
                          : "text-slate-400 hover:text-white hover:bg-white/[0.05] border border-transparent"
                      }`}
                    >
                      <span className="text-xs">{route.icon}</span>
                      <span>{route.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-slate-400 text-center mt-3 max-w-sm">
              Cliquez directement dans l&apos;écran du téléphone ou utilisez la
              barre d&apos;onglets en bas pour naviguer entre les 5 écrans.
            </p>
          </div>

          {/* Fiches Fonctionnalités & Architecture */}
          <div className="lg:col-span-7 space-y-6">
            <section className="glass-card rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400" />
              <h2 className="font-display text-xl font-bold text-white mb-4">
                Fonctionnalités de l&apos;application
              </h2>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>
                    <strong className="text-white">📚 Horaire :</strong>{" "}
                    consultation rapide de la liste des cours de la session.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>
                    <strong className="text-white">
                      📝 Travaux interactifs (persistance locale) :
                    </strong>{" "}
                    ajoutez et supprimez vos travaux en temps réel — vos données
                    sont sauvegardées hors ligne via{" "}
                    <code className="text-cyan-300">AsyncStorage</code> (essaie
                    d&apos;ajouter un travail dans le téléphone et de recharger
                    !).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>
                    <strong className="text-white">📅 Examens :</strong> suivi
                    clair des évaluations à venir.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>
                    <strong className="text-white">🎯 Moyenne :</strong>{" "}
                    tableau de bord de suivi de la moyenne générale étudiante.
                  </span>
                </li>
              </ul>
            </section>

            <section className="glass-card rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold text-white mb-4">
                Architecture Technique Mobile &amp; Web
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                Développée avec <strong className="text-white">React Native</strong>{" "}
                et <strong className="text-white">Expo Router</strong> (routage
                basé sur les fichiers dans <code className="text-cyan-300">src/app/</code>),
                l&apos;application cible nativement Android, iOS et le Web grâce à{" "}
                <code className="text-cyan-300">react-native-web</code> et une
                persistance locale sans serveur via{" "}
                <code className="text-cyan-300">@react-native-async-storage/async-storage</code>.
              </p>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.08]">
                {[
                  "React Native",
                  "Expo SDK 56",
                  "Expo Router",
                  "TypeScript",
                  "AsyncStorage",
                  "React Native Web",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/[0.08] bg-slate-950/65 px-2.5 py-1 text-xs font-mono text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
