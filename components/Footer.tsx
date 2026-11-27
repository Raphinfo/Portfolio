export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-slate-800/80 bg-[#080d1a] px-6 py-16"
    >
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
          CONTACT
        </span>
        <h2 className="text-3xl font-bold text-white mt-2 mb-4">
          Discutons de votre prochain projet ou stage.
        </h2>
        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-8">
          Basé au Québec (Matane), disponible en présentiel ou en télétravail
          pour un stage ou un poste junior : développeur web, développeur de
          jeux, soutien TI ou technicien informatique.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="mailto:pougoumraphael@gmail.com"
            className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition"
          >
            pougoumraphael@gmail.com
          </a>
          <a
            href="https://github.com/Raphinfo"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-blue-400 transition"
          >
            GitHub (@Raphinfo) ↗
          </a>
        </div>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} Raphael Pougoum Deuken · Québec, Canada
        </p>
      </div>
    </footer>
  );
}
