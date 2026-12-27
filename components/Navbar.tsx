import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#05070e]/75 backdrop-blur-xl">
      <nav
        aria-label="Navigation principale"
        className="max-w-6xl mx-auto flex flex-wrap justify-between items-center px-6 py-3.5 gap-4"
      >
        <Link
          href="/"
          className="group inline-flex items-center gap-3 text-base font-bold tracking-tight text-white"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-500 text-xs font-extrabold text-[#040814] shadow-lg shadow-cyan-500/25 transition-transform group-hover:scale-105">
            RD
          </span>
          <div className="leading-tight">
            <span className="font-display block text-white">Raphael Deuken</span>
            <span className="block text-[10px] font-mono uppercase tracking-widest text-cyan-300/80">
              TI · Web · 3D
            </span>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-2 sm:gap-5 text-sm font-medium text-slate-300">
          <Link href="/#technologies" className="hover:text-cyan-300 transition">
            Compétences
          </Link>
          <Link href="/#projects" className="hover:text-cyan-300 transition">
            Projets
          </Link>
          <Link href="/#certifications" className="hover:text-cyan-300 transition">
            Certifications
          </Link>
          <Link
            href="/projets/ordibench-studio"
            className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200 hover:border-cyan-300/60 hover:bg-cyan-400/20 transition"
          >
            OrdiBench 3D
          </Link>
          <Link
            href="/jeux/samourai"
            className="rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs font-semibold text-violet-200 hover:border-violet-300/60 hover:bg-violet-400/20 transition"
          >
            Jouer (Unity)
          </Link>
          <Link href="/#contact" className="hover:text-cyan-300 transition">
            Contact
          </Link>
          <a
            href="https://github.com/Raphinfo"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs"
          >
            GitHub ↗
          </a>
        </div>
      </nav>
    </header>
  );
}
