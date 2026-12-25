import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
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
  const { pathname } = useLocation();
  // Empty on the home page, where the links are plain fragments.
  const homePrefix = pathname === "/" ? "" : "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string>();
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (homePrefix) return; // The sections are only on the home page.
      // The last section can be too short to reach the reading line on tall screens.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const line = atBottom ? Infinity : window.innerHeight * 0.4;
      setActive(
        navItems.filter(({ href }) => document.querySelector(href)!.getBoundingClientRect().top <= line).at(-1)?.href
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [homePrefix]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMobileOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "bg-background/90 backdrop-blur-xl border-border"
          : "bg-background/0 border-transparent"
      }`}
    >
      <div className="px-6">
      <div className="max-w-6xl mx-auto h-16 flex items-center justify-between">
        <a href={homePrefix || "#"} className="font-display text-2xl font-extrabold tracking-tight text-foreground">
          Al Zadid Yusuf
        </a>

        {/* Desktop */}
        <nav aria-label="Main" className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={homePrefix + item.href}
              aria-current={active === item.href ? "location" : undefined}
              className="relative py-3 text-sm font-medium text-muted-foreground aria-[current]:text-foreground hover:text-primary transition-colors duration-200"
            >
              {item.label}
              {active === item.href && (
                <motion.span
                  layoutId="nav-active"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  className="absolute inset-x-0 bottom-1.5 h-0.5 bg-primary"
                />
              )}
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
            ref={menuButton}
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
                  href={homePrefix + item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active === item.href ? "location" : undefined}
                  className="font-medium text-foreground aria-[current]:text-primary hover:text-primary py-3 transition-colors duration-200"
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
    </header>
  );
};

export default Navbar;
