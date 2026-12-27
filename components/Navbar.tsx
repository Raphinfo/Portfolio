import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#060913]/85 backdrop-blur-md">
      <nav
        aria-label="Navigation principale"
        className="max-w-6xl mx-auto flex flex-wrap justify-between items-center px-6 py-4 gap-4"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-700 text-sm font-extrabold text-white shadow-md shadow-blue-500/20">
            RD
          </span>
          <span>Raphael Deuken</span>
        </Link>

        <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-300">
          <Link href="/#technologies" className="hover:text-white transition">
            Compétences
          </Link>
          <Link href="/#projects" className="hover:text-white transition">
            Projets
          </Link>
          <Link href="/#certifications" className="hover:text-white transition">
            Certifications
          </Link>
          <Link
            href="/projets/pcforge-studio"
            className="text-sky-300 hover:text-sky-200 transition font-semibold"
          >
            PCForge 3D
          </Link>
          <Link
            href="/jeux/samourai"
            className="text-amber-300 hover:text-amber-200 transition font-semibold"
          >
            Jouer (Unity)
          </Link>
          <Link href="/#contact" className="hover:text-white transition">
            Contact
          </Link>
          <a
            href="https://github.com/Raphinfo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-slate-100 hover:border-blue-500 hover:text-white transition"
          >
            GitHub ↗
          </a>
        </div>
      </nav>
    </header>
  );
}
