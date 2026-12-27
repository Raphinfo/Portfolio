"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import NetworkCanvas from "@/components/NetworkCanvas";

const ROLES = [
  "Développeur Web & 3D Interactive (React / Three.js)",
  "Technicien Réseau & Systèmes · Certifié Cisco CCNA",
  "Développeur Jeux Unity (C#) & IA Temps Réel",
];

const STATS = [
  { value: "8", label: "Projets déployés" },
  { value: "3", label: "Démos live intégrées" },
  { value: "2", label: "Certificats Cisco CCNA" },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden bg-grid-pattern px-6 pt-24 pb-20 md:pt-32 md:pb-28">
      {/* Interactive lightweight network-topology canvas (auto-pauses off-screen) */}
      <NetworkCanvas />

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
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-emerald-200 mb-7 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          Disponible pour un stage ou poste junior · Québec
        </span>

        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-gradient-hero mb-4 leading-[1.08]">
          Raphael Pougoum Deuken
        </h1>

        {/* Smooth rotating role subtitle (instant first paint, zero blocking) */}
        <div className="min-h-[32px] flex items-center justify-center mb-6">
          <AnimatePresence mode="wait">
            <motion.h2
              key={ROLES[roleIndex]}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
              className="text-base sm:text-xl font-medium text-cyan-200/95"
            >
              {ROLES[roleIndex]}
            </motion.h2>
          </AnimatePresence>
        </div>

        <p className="max-w-2xl mx-auto text-slate-300/90 text-sm sm:text-base leading-relaxed mb-9">
          Étudiant de 3ᵉ année en Techniques de l’informatique au Cégep de
          Matane. Je conçois des produits concrets de bout en bout : simulateur
          PC 3D &amp; outils métiers, SaaS de facturation québécois, jeux 2D
          Unity/IA et infrastructures Linux &amp; Cisco.
        </p>

        <div className="flex flex-wrap justify-center gap-3.5 mb-12">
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

        {/* Compact key metrics bar */}
        <div className="inline-flex flex-wrap justify-center items-center gap-6 sm:gap-10 rounded-2xl border border-white/[0.08] bg-slate-950/60 px-6 py-3.5 backdrop-blur-md mb-12">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-2xl font-bold text-white">
                {s.value}
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                {s.label}
              </div>
            </div>
          ))}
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
