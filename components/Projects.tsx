"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

type Category = "ALL" | "WEB" | "AI" | "SYSTEMS";

type Project = {
  name: string;
  category: Exclude<Category, "ALL">;
  badge: string;
  description: string;
  highlights: string[];
  technologies: string[];
  links: { label: string; url: string; primary?: boolean; internal?: boolean }[];
};

const CATEGORY_ACCENTS: Record<
  Exclude<Category, "ALL">,
  { bar: string; badge: string }
> = {
  WEB: {
    bar: "from-cyan-400 via-sky-400 to-indigo-400",
    badge: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
  },
  AI: {
    bar: "from-violet-400 via-fuchsia-400 to-pink-400",
    badge: "border-violet-400/30 bg-violet-400/10 text-violet-200",
  },
  SYSTEMS: {
    bar: "from-emerald-400 via-teal-400 to-cyan-400",
    badge: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  },
};

const PROJECTS: Project[] = [
  {
    name: "OrdiBench Studio",
    category: "WEB",
    badge: "Projet phare · Simulateur 3D & Atelier TI (Live)",
    description:
      "Application web 3D complète dédiée aux techniciens informatiques : simulation interactive de montage PC (Three.js), vérification de compatibilité et POST/BIOS, devis client PDF avec calculateur de marge privé, diagnostic PC/réseau réel par scripts USB, Mini-CRM clients et PWA hors-ligne.",
    highlights: [
      "Scène 3D interactive (React Three Fiber) : 50+ composants réels, visserie & câblage animés, vue éclatée, flux d’air et 4 thèmes studio",
      "Suite Atelier Pro : Mini-CRM clients, checklist qualité/livraison PDF 12 points, assistant d’upgrade PC par ROI et calculateur de rentabilité privé",
      "Diagnostic PC physique Windows (.bat) & Linux (.sh) avec tests matériel/réseau + plugin d’installation PWA 100 % hors-ligne",
    ],
    technologies: [
      "React 18",
      "TypeScript",
      "Three.js / R3F",
      "Zustand",
      "Tailwind CSS",
      "Vite",
      "PWA Hors-Ligne",
    ],
    links: [
      {
        label: "Lancer le Studio 3D ▶",
        url: "/projets/ordibench-studio",
        primary: true,
        internal: true,
      },
      {
        label: "Plein écran / PWA ↗",
        url: "/apps/ordibench-studio/index.html",
      },
    ],
  },
  {
    name: "Québec Facture",
    category: "WEB",
    badge: "Projet phare · SaaS En ligne",
    description:
      "Application SaaS de facturation complète adaptée au Québec : clients, soumissions, factures PDF générées côté serveur, calcul exact TPS/TVQ, Virement Interac, rapports fiscaux et export CSV.",
    highlights: [
      "Émission atomique en PostgreSQL (qf_issue_invoice) testée contre 8 requêtes concurrentes Docker",
      "Webhooks Stripe idempotents, sessions hachées SHA-256, protection CSRF par origine",
      "22 tests unitaires, tests DB PostgreSQL 17 et CI GitHub Actions automatisée",
    ],
    technologies: [
      "Next.js 16",
      "TypeScript",
      "PostgreSQL (Neon)",
      "Prisma",
      "Stripe",
      "Resend",
      "pdf-lib",
    ],
    links: [
      {
        label: "Démo en ligne ↗",
        url: "https://quebecfacture.com",
        primary: true,
      },
      {
        label: "Code GitHub",
        url: "https://github.com/Raphinfo/quebec-facture",
      },
    ],
  },
  {
    name: "Samouraï : La Voie du Katana",
    category: "AI",
    badge: "Jeu Unity 2D · Jouable en ligne (WebGL)",
    description:
      "Jeu d'action-plateforme 2D complet en pixel-art japonais développé avec Unity 6 et C# : cinématique d'histoire en 4 actes, 4 guerriers jouables, 3 chapitres (15 stages), 6 classes d'ennemis et 3 Boss uniques.",
    highlights: [
      "Combat nerveux : combo katana 3 coups, parade parfaite, dash invincible et renvoi de projectiles",
      "Tilemap 2D, éclairage URP 2D, animateur de spritesheets 128×128 et bande-son japonaise dynamique",
      "Compilé en WebGL pour jouer directement dans le navigateur depuis le portfolio",
    ],
    technologies: [
      "Unity 6",
      "C#",
      "Tilemap 2D",
      "URP 2D",
      "WebGL",
      "Spritesheets",
    ],
    links: [
      {
        label: "Jouer dans le navigateur ▶",
        url: "/jeux/samourai",
        primary: true,
        internal: true,
      },
    ],
  },
  {
    name: "NeuroDuel IA",
    category: "AI",
    badge: "Intelligence Artificielle · Java & PyTorch",
    description:
      "Jeu de combat 2D temps réel (120 FPS) doté d’une IA autonome hybride entraînée par imitation (Behavioral Cloning) et apprentissage par renforcement (PPO).",
    highlights: [
      "120 000 transitions d’expert + 65 000 pas PPO sur 51 features normalisées et 12 actions discrètes",
      "Correction du reward hacking en environnement d’entraînement",
      "Inférence neuronale pure en Java 21 sans aucune dépendance Python à l’exécution",
    ],
    technologies: [
      "Java 21",
      "Python",
      "PyTorch",
      "Gymnasium",
      "Stable-Baselines3 (PPO)",
      "Java2D",
    ],
    links: [],
  },
  {
    name: "Sécurité VPS & Honeypot OpenCanary",
    category: "SYSTEMS",
    badge: "Cybersécurité & Linux",
    description:
      "Durcissement complet d’un serveur VPS Linux : surveillance réseau, sauvegardes automatisées et déploiement d’un pot de miel (honeypot) OpenCanary pour détecter les tentatives d’intrusion.",
    highlights: [
      "Configuration pare-feu, journalisation et alertes d’intrusion",
      "Déploiement et supervision de services leurres OpenCanary",
    ],
    technologies: ["Linux", "VPS", "OpenCanary", "Sécurité", "Bash"],
    links: [
      {
        label: "Code GitHub",
        url: "https://github.com/Raphinfo/Projet-Securite-TP1-Rapahel-2026",
        primary: true,
      },
    ],
  },
  {
    name: "ElectraHub",
    category: "WEB",
    badge: "Web Transactionnel · En ligne (Démo)",
    description:
      "Site e-commerce transactionnel bilingue (FR/EN) pour composants électroniques, microcontrôleurs et matériel réseau : catalogue, fiches détaillées, tunnel de commande et tableau de bord membre.",
    highlights: [
      "Architecture MVC en PHP/MySQL avec gestion de compte et tunnel de commande en 4 étapes",
      "Interface bilingue FR/EN et environnement conteneurisé avec Docker",
    ],
    technologies: ["PHP", "MySQL", "Docker", "JavaScript", "i18n"],
    links: [
      {
        label: "Démo en ligne ↗",
        url: "https://demo.electrahub.lol/fr/",
        primary: true,
      },
    ],
  },
  {
    name: "SportPulse",
    category: "WEB",
    badge: "Web AJAX & PHP · En ligne (Démo)",
    description:
      "Portail d'actualité sportive dynamique développé avec PHP et requêtes asynchrones AJAX : recherche instantanée, filtres par sport, gestion de favoris, notation par étoiles, commentaires et blog.",
    highlights: [
      "Interactions temps réel sans rechargement de page via JavaScript / AJAX",
      "Modules complets : recherche en direct, favoris, votes et écran d'alertes",
    ],
    technologies: ["PHP", "JavaScript", "AJAX", "CSS3", "MySQL"],
    links: [
      {
        label: "Démo en ligne ↗",
        url: "https://lab.rpd-labs.com/sport/",
        primary: true,
      },
    ],
  },
  {
    name: "Hub Étudiant TI",
    category: "SYSTEMS",
    badge: "Application Mobile · Démo Live (Expo)",
    description:
      "Application mobile React Native / Expo permettant aux étudiants d’organiser leurs cours, travaux, examens et moyenne générale avec persistance locale hors ligne.",
    highlights: [
      "Interface mobile fluide avec Expo Router, TypeScript et stockage local AsyncStorage",
      "Démo interactive directement testable dans le navigateur depuis le portfolio",
    ],
    technologies: ["React Native", "Expo", "Expo Router", "TypeScript", "AsyncStorage"],
    links: [
      {
        label: "Ouvrir l'app (Démo) ▶",
        url: "/projets/hub-etudiant-ti",
        primary: true,
        internal: true,
      },
      {
        label: "Code GitHub",
        url: "https://github.com/Raphinfo/hub-etudiant-ti",
      },
    ],
  },
];

const FILTERS: { id: Category; label: string }[] = [
  { id: "ALL", label: "Tous les projets" },
  { id: "WEB", label: "Web & 3D" },
  { id: "AI", label: "Jeux & IA" },
  { id: "SYSTEMS", label: "Mobile & Systèmes TI" },
];

export default function Projects() {
  const [filter, setFilter] = useState<Category>("ALL");
  const visible =
    filter === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="px-6 py-20 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-cyan-300">
            RÉALISATIONS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
            Projets sélectionnés
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-3 text-sm sm:text-base">
            Applications interactives déployées en ligne : simulateur PC 3D,
            SaaS de facturation, jeu Unity WebGL, IA temps réel et sécurité
            Linux.
          </p>
        </div>

        <div
          className="flex flex-wrap justify-center gap-2 mb-12"
          role="group"
          aria-label="Filtrer les projets"
        >
          <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-white/[0.08] bg-slate-950/70 p-1.5 backdrop-blur-md">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  filter === f.id
                    ? "btn-primary"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {visible.map((project) => {
            const accent = CATEGORY_ACCENTS[project.category];
            return (
              <motion.article
                key={project.name}
                layout
                whileHover={{ y: -4 }}
                className="glass-card relative flex flex-col justify-between rounded-2xl p-6 overflow-hidden"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${accent.bar}`}
                />

                <div>
                  <span
                    className={`inline-block rounded-full border px-3 py-1 text-[11px] font-semibold mb-3.5 ${accent.badge}`}
                  >
                    {project.badge}
                  </span>

                  <h3 className="font-display text-2xl font-bold text-white mb-3">
                    {project.name}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <ul className="space-y-1.5 text-xs text-slate-400 mb-5">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-emerald-400 font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-1.5 flex-wrap mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.08] bg-slate-950/65 px-2.5 py-1 text-[11px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 flex-wrap pt-4 border-t border-white/[0.08]">
                  {project.links.length > 0 ? (
                    project.links.map((link) =>
                      link.internal ? (
                        <Link
                          key={link.label}
                          href={link.url}
                          className={`inline-flex items-center rounded-xl px-4 py-2 text-sm transition ${
                            link.primary ? "btn-primary" : "btn-secondary"
                          }`}
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center rounded-xl px-4 py-2 text-sm transition ${
                            link.primary ? "btn-primary" : "btn-secondary"
                          }`}
                        >
                          {link.label}
                        </a>
                      )
                    )
                  ) : (
                    <span className="text-xs text-slate-400">
                      Projet académique privé — démonstration et code
                      disponibles en entrevue.
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
