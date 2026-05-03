import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = ["Home", "About", "Skills", "Projects", "Contact"];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (label) => {
    const section = document.getElementById(label.toLowerCase());
    section?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition ${
        isScrolled ? "border-b border-white/10 bg-black/75 shadow-glow backdrop-blur-xl" : "bg-black/20"
      }`}
    >
      <nav className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-4">
        <button
          type="button"
          onClick={() => handleNav("Home")}
          className="group flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-cyan-300"
          aria-label="Go to home"
        >
          <span className="grid h-12 w-12 place-items-center rounded-full border border-cyan-300/35 bg-white/10 text-lg font-black text-cyan-100 shadow-glow transition group-hover:border-cyan-200">
            DG
          </span>
          <span className="hidden text-sm font-semibold uppercase tracking-[0.22em] text-slate-300 sm:inline">
            Portfolio
          </span>
        </button>

        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <button
              key={link}
              type="button"
              onClick={() => handleNav(link)}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-300"
            >
              {link}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-white/10 bg-black/90 px-4 pb-5 pt-2 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link}
                type="button"
                onClick={() => handleNav(link)}
                className="rounded-lg px-4 py-3 text-left text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-cyan-200"
              >
                {link}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
