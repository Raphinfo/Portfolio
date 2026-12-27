import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-custom",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display-custom",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-custom",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title:
    "Raphael Pougoum Deuken — Développeur Web, 3D & Jeux · Soutien TI & Cisco CCNA",
  description:
    "Portfolio de Raphael Pougoum Deuken, étudiant de 3e année en Techniques de l'informatique au Cégep de Matane. Projets Web & 3D, jeux Unity, certifications Cisco CCNA et soutien TI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr-CA"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#0c1018] text-[#e6e9f0] selection:bg-[#e9c46a]/30 selection:text-[#f6f1e3]">
        {children}
      </body>
    </html>
  );
}
