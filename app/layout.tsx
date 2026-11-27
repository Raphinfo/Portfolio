import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Raphael Pougoum Deuken — Stagiaire TI · Développeur Web, Jeux & Soutien TI",
  description:
    "Portfolio de Raphael Pougoum Deuken, étudiant de 3e année en Techniques de l'informatique au Cégep de Matane. À la recherche d'un stage ou poste junior : développeur web, jeux, soutien TI et technicien informatique.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr-CA"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#060913] text-slate-100">
        {children}
      </body>
    </html>
  );
}
