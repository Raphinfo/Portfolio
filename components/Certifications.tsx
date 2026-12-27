"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

type Certification = {
  id: string;
  title: string;
  shortLabel: string;
  issuer: string;
  academy: string;
  instructor: string;
  date: string;
  certId?: string;
  description: string;
  skills: string[];
  pdfUrl: string;
  previewUrl: string;
};

const CERTIFICATIONS: Certification[] = [
  {
    id: "ccna-srwe",
    title: "CCNA : Switching, Routing, and Wireless Essentials",
    shortLabel: "Cisco Networking Academy · CCNA (SRWE)",
    issuer: "Cisco Networking Academy",
    academy: "Cégep de Matane — Département informatique",
    instructor: "Ken Bourgoin",
    date: "18 janvier 2026",
    description:
      "Configuration avancée de commutateurs et routeurs Cisco : segmentation VLAN, routage inter-VLAN, Spanning Tree (STP), EtherChannel, DHCPv4/v6, sécurité de couche 2 et déploiement de réseaux sans fil (WLAN).",
    skills: [
      "VLAN & Inter-VLAN",
      "STP & EtherChannel",
      "DHCPv4 / DHCPv6",
      "Sécurité L2",
      "Réseaux sans fil (WLAN)",
      "Cisco IOS",
    ],
    pdfUrl: "/certificats/ccna-switching-routing-wireless-essentials.pdf",
    previewUrl: "/certificats/ccna-switching-routing-wireless-essentials.jpg",
  },
  {
    id: "ccna-ensa",
    title: "CCNA : Enterprise Networking, Security & Automation",
    shortLabel: "Cisco Networking Academy · CCNA (ENSA)",
    issuer: "Cisco Networking Academy",
    academy: "Cégep de Matane — Département informatique",
    instructor: "Ken Bourgoin",
    date: "1er juin 2026",
    certId: "0bd02b7b-d067-4b6b-a634-77562453b2e2",
    description:
      "Réseaux d’entreprise évolutifs et sécurisés : routage dynamique OSPFv2, listes de contrôle d’accès (ACL), traduction d’adresses NAT/PAT, concepts WAN/VPN, QoS, supervision réseau et automatisation.",
    skills: [
      "OSPFv2",
      "ACLs & Sécurité réseau",
      "NAT / PAT",
      "WAN & VPN",
      "QoS & Supervision",
      "Automatisation réseau",
    ],
    pdfUrl: "/certificats/ccna-enterprise-networking-security-automation.pdf",
    previewUrl: "/certificats/ccna-enterprise-networking-security-automation.jpg",
  },
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  return (
    <section
      id="certifications"
      className="px-6 py-20 border-t border-slate-800/80 bg-[#080d1a]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
            CERTIFICATIONS OFFICIELLES
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Certifications Cisco Networking Academy
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-3 text-sm sm:text-base">
            Attestations officielles Cisco CCNA obtenues au Cégep de Matane en
            commutation, routage, sécurité réseau et automatisation
            d&apos;entreprise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <motion.article
              key={cert.id}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden hover:border-blue-500/50 transition"
            >
              <div>
                {/* Aperçu cliquable du certificat officiel */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`Agrandir le certificat ${cert.title}`}
                  className="group relative block w-full bg-slate-950 border-b border-slate-800 overflow-hidden cursor-pointer text-left"
                >
                  <Image
                    src={cert.previewUrl}
                    alt={`Certificat officiel ${cert.title} — Raphael Pougoum Deuken`}
                    width={1650}
                    height={1275}
                    className="w-full h-56 sm:h-64 object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition" />
                  <span className="absolute bottom-3 right-3 rounded-lg border border-slate-700/80 bg-slate-950/90 px-2.5 py-1 text-xs font-semibold text-slate-200 backdrop-blur-sm">
                    Cliquer pour agrandir 🔍
                  </span>
                </button>

                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-block rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300">
                      {cert.shortLabel}
                    </span>
                    <span className="text-xs font-medium text-emerald-400">
                      ✓ Obtenu le {cert.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">
                    {cert.title}
                  </h3>

                  <p className="text-xs text-slate-400 mb-3">
                    {cert.academy} · Instructeur : {cert.instructor}
                    {cert.certId ? ` · ID : ${cert.certId}` : ""}
                  </p>

                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {cert.description}
                  </p>

                  <div className="flex gap-2 flex-wrap">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-slate-700/80 bg-slate-950/60 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-slate-800/80 flex flex-wrap gap-3">
                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 transition"
                >
                  Ouvrir le PDF ↗
                </a>
                <a
                  href={cert.pdfUrl}
                  download
                  className="inline-flex items-center rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2 text-sm font-semibold text-slate-100 hover:border-slate-500 transition"
                >
                  Télécharger
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Visionneuse modale haute résolution */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl border border-slate-700 bg-[#0b1020] overflow-hidden shadow-2xl"
          >
            <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-white">
                  {selectedCert.title}
                </h3>
                <p className="text-xs text-slate-400">
                  {selectedCert.issuer} · {selectedCert.date}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={selectedCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500 transition"
                >
                  PDF original ↗
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 cursor-pointer"
                >
                  Fermer ✕
                </button>
              </div>
            </div>
            <div className="p-3 bg-slate-950 max-h-[80vh] overflow-auto">
              <Image
                src={selectedCert.previewUrl}
                alt={selectedCert.title}
                width={1650}
                height={1275}
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
