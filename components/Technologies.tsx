"use client";

import { motion } from "framer-motion";

const stacks = [
  {
    title: "Développement Web",
    accent: "border-blue-500/30",
    items: [
      "HTML5 / CSS3 / JavaScript (AJAX)",
      "React, Next.js & TypeScript",
      "Three.js / React Three Fiber (3D Web) & PWA",
      "Tailwind CSS",
      "PHP & MySQL",
      "API REST & intégration Stripe",
    ],
  },
  {
    title: "Jeux, Mobile & Logiciel",
    accent: "border-indigo-500/30",
    items: [
      "Unity (Tilemap, slice assets, scripts C#)",
      "Java 21, JavaFX & Jeu 2D (Java2D)",
      "React Native & Expo",
      "Python & IA (PyTorch, PPO)",
      "Tests & débogage",
    ],
  },
  {
    title: "Soutien TI & Systèmes",
    accent: "border-amber-500/30",
    items: [
      "Windows Server, Active Directory & Cisco CCNA",
      "Administration Linux (Ubuntu) & VPS",
      "Docker, VMware & virtualisation",
      "Pare-feu, journaux & OpenCanary",
      "Git, GitHub & documentation",
    ],
  },
  {
    title: "Bases de données & Qualité",
    accent: "border-emerald-500/30",
    items: [
      "PostgreSQL (Neon) & Prisma ORM",
      "Modélisation SQL & sauvegardes",
      "Authentification & protection CSRF",
      "Tests unitaires & intégration",
      "CI avec GitHub Actions",
    ],
  },
];

export default function Technologies() {
  return (
    <section
      id="technologies"
      className="px-6 py-20 border-t border-slate-800/80 bg-[#080d1a]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
            STACK TECHNIQUE
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Compétences &amp; Technologies
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stacks.map((group) => (
            <motion.div
              key={group.title}
              whileHover={{ y: -4 }}
              className={`rounded-2xl border ${group.accent} bg-slate-900/70 p-6 transition`}
            >
              <h3 className="text-lg font-bold text-white mb-4">
                {group.title}
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-blue-400">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
