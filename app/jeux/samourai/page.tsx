import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import SamouraiGamePlayer from "@/components/SamouraiGamePlayer";

export const metadata: Metadata = {
  title: "Samouraï : La Voie du Katana | Raphael Pougoum Deuken",
  description:
    "Jouez directement dans votre navigateur à Samouraï : La Voie du Katana, jeu d'action-plateforme 2D développé avec Unity 6 et C# par Raphael Pougoum Deuken.",
};

export default function SamouraiGamePage() {
  return (
    <div className="min-h-screen bg-[#060913] text-white">
      <Navbar />
      <SamouraiGamePlayer />
    </div>
  );
}
