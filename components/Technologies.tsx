"use client";

import { motion } from "framer-motion";

const stacks = [
  {
    title: "Web & 3D Moderne",
    topBar: "from-cyan-400 to-sky-500",
    dot: "bg-cyan-400",
    labelColor: "text-cyan-300",
    items: [
      "React, Next.js & TypeScript",
      "Three.js / React Three Fiber & PWA",
      "Tailwind CSS & UI moderne",
      "PHP, MySQL & AJAX",
      "API REST & intégration Stripe",
    ],
  },
  {
    title: "Jeux, Mobile & IA",
    topBar: "from-violet-400 to-fuchsia-500",
    dot: "bg-violet-400",
    labelColor: "text-violet-300",
    items: [
      "Unity 6 (Tilemap, URP 2D, C#, WebGL)",
      "Java 21 & Jeu 2D temps réel",
      "React Native & Expo",
      "Python, PyTorch & PPO (RL)",
      "Tests & optimisation",
    ],
  },
  {
    title: "Réseaux & Systèmes TI",
    topBar: "from-emerald-400 to-teal-500",
    dot: "bg-emerald-400",
    labelColor: "text-emerald-300",
    items: [
      "Cisco CCNA (SRWE & ENSA)",
      "Windows Server & Active Directory",
      "Administration Linux (Ubuntu) & VPS",
      "Docker, VMware & virtualisation",
      "Pare-feu, VPN, journaux & OpenCanary",
    ],
  },
  {
    title: "Données & Qualité",
    topBar: "from-amber-400 to-orange-500",
    dot: "bg-amber-400",
    labelColor: "text-amber-300",
    items: [
      "PostgreSQL (Neon) & Prisma ORM",
      "Modélisation SQL & sauvegardes",
      "Auth sécurisée & protection CSRF",
      "Tests unitaires & intégration",
      "CI/CD GitHub Actions & Vercel",
    ],
  },
];

export default function Technologies() {
  return (
    <section
      id="technologies"
      className="px-6 py-20 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-cyan-300">
            STACK TECHNIQUE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
            Compétences &amp; Technologies
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mt-3">
            Un profil hybride alliant développement applicatif moderne,
            administration systèmes et réseaux certifiés Cisco.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stacks.map((group) => (
            <motion.div
              key={group.title}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-6 relative overflow-hidden"
            >
              <div
                className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${group.topBar}`}
              />
              <h3
                className={`font-display text-base font-bold mb-4 flex items-center gap-2 ${group.labelColor}`}
              >
                <span className={`h-2 w-2 rounded-full ${group.dot}`} />
                <span className="text-white">{group.title}</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 opacity-80 ${group.dot}`}
                    />
                    <span className="leading-snug">{item}</span>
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
