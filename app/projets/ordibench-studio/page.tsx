import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import OrdiBenchPlayer from "@/components/OrdiBenchPlayer";

export const metadata: Metadata = {
  title: "OrdiBench Studio | Raphael Pougoum Deuken",
  description:
    "Simulateur virtuel 3D de montage PC, diagnostic matériel/réseau réel, devis client PDF, Mini-CRM et assistant upgrade développé en React, TypeScript et Three.js par Raphael Pougoum Deuken.",
};

export default function OrdiBenchStudioPage() {
  return (
    <div className="min-h-screen text-white">
      <Navbar />
      <OrdiBenchPlayer />
    </div>
  );
}
