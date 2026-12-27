"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-grid-pattern px-6 pt-24 pb-20 md:pt-32 md:pb-28">
      {/* Ambient Aurora Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -top-32 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-gradient-to-r from-cyan-500/20 via-sky-500/15 to-indigo-500/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-48 h-72 w-72 rounded-full bg-emerald-500/10 blur-[100px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative max-w-4xl mx-auto text-center"
      >
        <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-emerald-200 mb-7 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          Disponible pour un stage ou poste junior · Québec
        </span>

        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-gradient-hero mb-5 leading-[1.08]">
          Raphael Pougoum Deuken
        </h1>

        <h2 className="text-base sm:text-xl font-medium text-slate-200/90 mb-6">
          Développeur Web, 3D &amp; Jeux Junior{" "}
          <span className="text-cyan-400 mx-1.5">·</span> Soutien TI &amp;
          Technicien Réseau{" "}
          <span className="text-cyan-400 mx-1.5">·</span> Certifié Cisco CCNA
        </h2>

        <p className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base leading-relaxed mb-10">
          Étudiant de 3ᵉ année en Techniques de l’informatique au Cégep de
          Matane. Je conçois des produits concrets de bout en bout : simulateur
          PC 3D &amp; outils métiers, SaaS de facturation québécois, jeux 2D
          Unity/IA et infrastructures Linux &amp; Cisco.
        </p>

        <div className="flex flex-wrap justify-center gap-3.5 mb-16">
          <a
            href="#projects"
            className="btn-primary rounded-xl px-6 py-3 text-sm inline-flex items-center gap-2"
          >
            Explorer mes projets ↓
          </a>
          <Link
            href="/projets/ordibench-studio"
            className="btn-secondary rounded-xl px-6 py-3 text-sm inline-flex items-center gap-2 border-cyan-400/35 text-cyan-200 hover:text-white"
          >
            Tester OrdiBench Studio ▶
          </Link>
          <a
            href="https://quebecfacture.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary rounded-xl px-6 py-3 text-sm inline-flex items-center gap-2"
          >
            Québec Facture ↗
          </a>
          <a
            href="#contact"
            className="btn-secondary rounded-xl px-5 py-3 text-sm inline-flex items-center gap-2"
          >
            Me contacter
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left">
          <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-400 to-sky-500" />
            <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-cyan-300">
              Web &amp; 3D Interactive
            </p>
            <p className="mt-2 text-sm text-slate-100 font-medium">
              React · Next.js · Three.js · TypeScript · PHP
            </p>
          </div>
          <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-violet-400 to-fuchsia-500" />
            <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-violet-300">
              Jeux &amp; IA Temps Réel
            </p>
            <p className="mt-2 text-sm text-slate-100 font-medium">
              Unity 6 (C#) · Java 21 · PyTorch · PPO
            </p>
          </div>
          <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-400 to-teal-400" />
            <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-emerald-300">
              Réseaux &amp; Soutien TI
            </p>
            <p className="mt-2 text-sm text-slate-100 font-medium">
              Cisco CCNA · Linux · Docker · Cybersécurité
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
