"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-24 pb-20 md:pt-32 md:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-96 max-w-3xl rounded-full bg-blue-600/15 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative max-w-4xl mx-auto text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-300 mb-6">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Disponible pour un stage ou poste junior · Québec
        </span>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-5 leading-tight">
          Raphael Pougoum Deuken
        </h1>

        <h2 className="text-lg sm:text-2xl font-medium text-blue-300 mb-6">
          Développeur Web &amp; Jeux Junior · Soutien TI · Technicien
          informatique
        </h2>

        <p className="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg leading-relaxed mb-10">
          Étudiant de 3ᵉ année en Techniques de l’informatique au Cégep de
          Matane. Polyvalent, curieux et persévérant, j’apprends en bâtissant des
          projets concrets : sites web, jeux 2D (Unity, Java), applications
          mobiles et administration de serveurs Linux.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-14">
          <a
            href="#projects"
            className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-500 transition"
          >
            Voir mes projets ↓
          </a>
          <a
            href="https://quebecfacture.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-700 bg-slate-900/90 px-6 py-3 text-sm font-semibold text-slate-100 hover:border-blue-400 transition"
          >
            Démo Québec Facture ↗
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 transition"
          >
            Me contacter
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              Développement Web
            </p>
            <p className="mt-1 text-sm text-slate-200 font-medium">
              HTML/CSS · React · Next.js · PHP
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Jeux &amp; Logiciel
            </p>
            <p className="mt-1 text-sm text-slate-200 font-medium">
              Unity (C#) · Java 21 · JavaFX · Python
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Soutien TI &amp; Systèmes
            </p>
            <p className="mt-1 text-sm text-slate-200 font-medium">
              Linux · Docker · Réseau · Git
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
