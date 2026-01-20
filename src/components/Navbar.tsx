import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Store, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-card border-b border-border"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-center overflow-hidden">
              <img src="/logo.png" alt="Teraxon" className="w-full h-full object-contain" loading="lazy" />
            </div>
            <span className="text-lg font-bold text-foreground">Teraxon</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <>
            <div
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm md:hidden z-40"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="fixed inset-x-4 top-20 md:hidden rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 shadow-2xl z-50"
            >
              <div className="px-4 pt-4 pb-3 border-b border-slate-800 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="w-10 h-10 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-center overflow-hidden">
                    <img src="/logo.png" alt="Teraxon" className="w-full h-full object-contain" loading="lazy" />
                  </div>
                  <span className="text-lg font-bold text-foreground">Teraxon</span>
                </Link>
                <button className="p-2 text-muted-foreground" onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex flex-col px-4 py-3 gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="block rounded-xl px-4 py-3 text-base text-foreground bg-slate-900/60 border border-slate-800 hover:border-sky-500/60 hover:bg-slate-900 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="px-4 pb-4 flex flex-col gap-2">
                <a
                  href="mailto:teraxonweb@gmail.com"
                  className="w-full text-center rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 text-white font-semibold py-3 shadow-lg shadow-sky-600/25"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Start a project
                </a>
                <a
                  href="tel:+919345320964"
                  className="w-full text-center rounded-xl border border-slate-800 text-foreground py-3 hover:border-sky-500/60 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Call us
                </a>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </motion.header>
  );
};

export default Navbar;
