import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HubEtudiantPlayer from "@/components/HubEtudiantPlayer";

export const metadata: Metadata = {
  title: "Hub Étudiant TI — Démo Mobile | Raphael Pougoum Deuken",
  description:
    "Testez directement dans votre navigateur l'application mobile Hub Étudiant TI développée avec React Native, Expo Router et TypeScript par Raphael Pougoum Deuken.",
};

export default function HubEtudiantPage() {
  return (
    <div className="min-h-screen text-white">
      <Navbar />
      <HubEtudiantPlayer />
    </div>
  );
}
