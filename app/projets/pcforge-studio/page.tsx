import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PCForgePlayer from "@/components/PCForgePlayer";

export const metadata: Metadata = {
  title: "PCForge Studio 3D | Raphael Pougoum Deuken",
  description:
    "Simulateur virtuel 3D de montage PC, diagnostic matériel/réseau réel, devis client PDF, Mini-CRM et assistant upgrade développé en React, TypeScript et Three.js par Raphael Pougoum Deuken.",
};

export default function PCForgeStudioPage() {
  return (
    <div className="min-h-screen bg-[#060913] text-white">
      <Navbar />
      <PCForgePlayer />
    </div>
  );
}
