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
  {
    value: "8",
    label: "Projets déployés",
    href: "#projects",
    color: "text-[#e9c46a]",
    dot: "bg-[#e9c46a]",
  },
  {
    value: "3",
    label: "Démos live intégrées",
    href: "#projects",
    color: "text-[#34d399]",
    dot: "bg-[#34d399]",
    pulse: true,
  },
  {
    value: "2",
    label: "Certificats Cisco CCNA",
    href: "#certifications",
    color: "text-[#2ec4b6]",
    dot: "bg-[#2ec4b6]",
  },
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
    <section className="relative overflow-hidden bg-grid-pattern px-6 pt-20 pb-20 md:pt-28 md:pb-24">
      <NetworkCanvas />

      {/* Subtle warm editorial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -top-28 -translate-x-1/2 h-[380px] w-[680px] rounded-full bg-[#e9c46a]/[0.07] blur-[110px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        <div className="mb-6 flex justify-center">
          <span className="section-pill">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2ec4b6] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2ec4b6]" />
            </span>
            00 · DISPONIBLE STAGE &amp; POSTE JUNIOR · QUÉBEC
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-gradient-hero mb-4 leading-[1.08]">
          Raphael Pougoum Deuken
        </h1>

        {/* Smooth rotating role subtitle */}
        <div className="min-h-[32px] flex items-center justify-center mb-6">
          <AnimatePresence mode="wait">
            <motion.h2
              key={ROLES[roleIndex]}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
              className="text-base sm:text-xl font-semibold text-[#e9c46a]"
            >
              {ROLES[roleIndex]}
            </motion.h2>
          </AnimatePresence>
        </div>

        <p className="max-w-2xl mx-auto text-[#c9d1e0] text-sm sm:text-base leading-relaxed mb-9">
          Étudiant de 3ᵉ année en Techniques de l’informatique au Cégep de
          Matane. Je conçois des produits concrets de bout en bout : simulateur
          PC 3D &amp; outils métiers, SaaS de facturation québécois, jeux 2D
          Unity/IA et infrastructures Linux &amp; Cisco.
        </p>

        <div className="flex flex-wrap justify-center gap-3.5 mb-12">
          <a
            href="#projects"
            className="btn-primary rounded-lg px-6 py-3 text-sm inline-flex items-center gap-2"
          >
            ▸ Explorer mes projets
          </a>
          <Link
            href="/projets/ordibench-studio"
            className="btn-secondary rounded-lg px-6 py-3 text-sm inline-flex items-center gap-2 border-[#2ec4b6]/45 text-[#5ce1d4] hover:border-[#2ec4b6] hover:text-[#f6f1e3]"
          >
            ▸ Tester OrdiBench Studio
          </Link>
          <a
            href="https://quebecfacture.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary rounded-lg px-6 py-3 text-sm inline-flex items-center gap-2"
          >
            Québec Facture ↗
          </a>
          <a
            href="#contact"
            className="btn-secondary rounded-lg px-5 py-3 text-sm inline-flex items-center gap-2"
          >
            Me contacter
          </a>
        </div>

        {/* Compact key metrics bar (semantically color-coded & clickable) */}
        <div className="inline-flex flex-wrap justify-center items-center gap-4 sm:gap-8 rounded-xl border border-[#e9c46a]/25 bg-[#141925]/90 px-6 py-3.5 mb-12 shadow-lg shadow-black/40">
          {STATS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="group text-center px-2.5 py-1 rounded-lg hover:bg-white/[0.04] transition"
            >
              <div className="inline-flex items-center justify-center gap-2">
                <span className="relative flex h-2 w-2">
                  {s.pulse && (
                    <span
                      className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${s.dot}`}
                    />
                  )}
                  <span
                    className={`relative inline-flex rounded-full h-2 w-2 ${s.dot}`}
                  />
                </span>
                <span
                  className={`font-display text-2xl font-bold ${s.color} group-hover:brightness-110 transition`}
                >
                  {s.value}
                </span>
              </div>
              <div className="text-[11px] font-mono text-[#9ba5b8] group-hover:text-[#f6f1e3] transition">
                {s.label}
              </div>
            </a>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left">
          <div className="glass-card rounded-xl p-5 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-[3px] bg-[#2ec4b6]" />
            <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#2ec4b6]">
              ▸ Web &amp; 3D Interactive
            </p>
            <p className="mt-2 text-sm text-[#f6f1e3] font-medium">
              React · Next.js · Three.js · TypeScript · PHP
            </p>
          </div>
          <div className="glass-card rounded-xl p-5 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-[3px] bg-[#e14d72]" />
            <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#e14d72]">
              ▸ Jeux &amp; IA Temps Réel
            </p>
            <p className="mt-2 text-sm text-[#f6f1e3] font-medium">
              Unity 6 (C#) · Java 21 · PyTorch · PPO
            </p>
          </div>
          <div className="glass-card rounded-xl p-5 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-[3px] bg-[#e9c46a]" />
            <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#e9c46a]">
              ▸ Réseaux &amp; Soutien TI
            </p>
            <p className="mt-2 text-sm text-[#f6f1e3] font-medium">
              Cisco CCNA · Linux · Docker · Cybersécurité
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
