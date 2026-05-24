import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Moon, Sun, Menu, X, Brain } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Domains", href: "#domains" },
  { label: "Pricing", href: "#pricing" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? "bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl"
            : "bg-white/95 backdrop-blur-xl border-b border-black/10 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
  onClick={() => scrollTo("#hero")}
  className="flex items-center gap-3 group"
>
  <div className="w-11 h-11 rounded-2xl overflow-hidden bg-gradient-to-br from-white-600 to-grey-500 shadow-lg flex items-center justify-center group-hover:scale-110 transition-all duration-300">
    
    <img
      src="/images/logo.svg"
      alt="DODO AI logo"
      className="w-full h-full scale-150 object-contain transition-transform duration-300 group-hover:scale-[1.7]"
    />

  </div>

  <span
    className={`text-xl font-semibold tracking-tight ${
      darkMode ? "text-white" : "text-gray-900"
    }`}
  >
    DODO<span className="text-violet-500">AI</span>
  </span>
</button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className={`text-sm transition-colors hover:text-violet-500 ${
                darkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleDarkMode}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 ${
              darkMode ? "bg-white/10 text-yellow-400 hover:bg-white/20" : "bg-black/5 text-gray-700 hover:bg-black/10"
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="hidden md:flex items-center px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-500 text-white text-sm hover:opacity-90 transition-opacity shadow-lg"
          >
            Apply Now
          </button>
          <button
            className={`md:hidden w-9 h-9 rounded-full flex items-center justify-center ${
              darkMode ? "bg-white/10 text-white" : "bg-black/5 text-gray-700"
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-t ${
              darkMode ? "bg-[#0a0a0f] border-white/10" : "bg-white border-black/10"
            }`}
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className={`text-left text-sm py-1 ${darkMode ? "text-gray-300" : "text-gray-600"}`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo("#contact")}
                className="w-full py-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-500 text-white text-sm"
              >
                Apply Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
