import { FaArrowUp } from "react-icons/fa";

function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/70 px-4 py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-5 text-center text-sm text-slate-400 sm:flex-row sm:text-left">
        <p>
          © 2026 Debmalya Guchait
          <span className="mx-2 text-slate-600">|</span>
          Built with React JS
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan-300/30 bg-white/5 text-cyan-200 transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-cyan-300"
          aria-label="Back to top"
        >
          <FaArrowUp />
        </button>
      </div>
    </footer>
  );
}

export default Footer;
