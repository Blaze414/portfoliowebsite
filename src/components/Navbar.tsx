import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { Magnetic } from "./ui/magnetic";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "bg-background/90 backdrop-blur-xl border-border"
          : "bg-background/0 border-transparent"
      }`}
    >
      <div className="px-6">
      <div className="max-w-6xl mx-auto h-16 flex items-center justify-between">
        <a href="#" className="font-display text-2xl font-extrabold tracking-tight text-foreground">
          Al Zadid Yusuf
        </a>

        {/* Desktop */}
        <nav aria-label="Main" className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
          <Magnetic range={70} intensity={0.3}>
            <a
              href="https://github.com/Blaze414"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-medium px-4 py-2 border border-border text-foreground hover:border-primary hover:text-primary active:scale-[0.96] transition-[border-color,color,scale] duration-200"
            >
              GitHub
            </a>
          </Magnetic>
          <ThemeToggle />
        </nav>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-1">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="grid place-items-center w-11 h-11 -mr-3 text-muted-foreground hover:text-primary transition-colors"
            aria-label="Menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            id="mobile-menu"
            className="md:hidden overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl"
          >
            <nav aria-label="Main" className="flex flex-col gap-1 px-6 py-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-medium text-foreground hover:text-primary py-3 transition-colors duration-200"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://github.com/Blaze414"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium px-4 py-3 mt-2 border border-border text-foreground hover:border-primary hover:text-primary transition-colors duration-200 text-center"
              >
                GitHub
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
