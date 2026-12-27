"use client";

import SpotlightCard from "@/components/SpotlightCard";

const stacks = [
  {
    title: "Web & 3D Moderne",
    topBar: "bg-[#2ec4b6]",
    marker: "text-[#2ec4b6]",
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
    topBar: "bg-[#e14d72]",
    marker: "text-[#e14d72]",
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
    topBar: "bg-[#e9c46a]",
    marker: "text-[#e9c46a]",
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
    topBar: "bg-[#34d399]",
    marker: "text-[#34d399]",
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
      className="px-6 py-20 border-t border-[#e9c46a]/15"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="section-pill">01 · STACK TECHNIQUE</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#f6f1e3] mt-4">
            Compétences &amp; Technologies
          </h2>
          <p className="text-[#9ba5b8] text-sm sm:text-base max-w-xl mx-auto mt-3">
            Un profil hybride alliant développement applicatif moderne,
            administration systèmes et réseaux certifiés Cisco.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stacks.map((group) => (
            <SpotlightCard
              key={group.title}
              className="rounded-xl p-6 relative overflow-hidden"
            >
              <div className={`absolute inset-x-0 top-0 h-[3px] ${group.topBar}`} />
              <h3 className="font-display text-base font-bold text-[#e9c46a] mb-4">
                {group.title}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#d6dbe6]">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className={`${group.marker} text-xs mt-0.5 shrink-0`}>
                      ▸
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
