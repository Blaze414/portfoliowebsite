import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { IconMenu2, IconX } from "@tabler/icons-react";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

/** In page order. The shelf holds projects too, but comes after About. */
const sections = ["#projects", "#about", "#more-projects", "#skills", "#certifications", "#contact"];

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
      const section = sections.filter((id) => document.querySelector(id)!.getBoundingClientRect().top <= line).at(-1);
      setActive(section === "#more-projects" ? "#projects" : section);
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
      className={`site-header fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "bg-background border-border"
          : "bg-background/0 border-transparent"
      }`}
    >
      <div className="page-gutter">
      <div className="page-column h-16 flex items-center justify-between">
        <a href={homePrefix || "#"} className="inline-flex items-center min-h-11 font-display text-xl max-[16rem]:text-sm font-semibold text-foreground">
          Al Zadid Yusuf
        </a>

        {/* Desktop */}
        <nav aria-label="Main" className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={homePrefix + item.href}
              aria-current={active === item.href ? "location" : undefined}
              className="relative -mx-2 px-2 py-3 text-sm font-medium text-muted-foreground aria-[current]:text-foreground hover:text-primary transition-colors duration-200"
            >
              {item.label}
              {active === item.href && (
                <motion.span
                  layoutId="nav-active"
                  transition={{ duration: 0.2 }}
                  className="absolute inset-x-2 bottom-1.5 h-0.5 bg-primary"
                />
              )}
            </a>
          ))}
            <a
              href="https://github.com/Blaze414"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-line-sm"
            >
              GitHub
            </a>
          <ThemeToggle />
        </nav>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-1">
          <ThemeToggle />
          <button
            ref={menuButton}
            onClick={() => setMobileOpen((v) => !v)}
            className="btn-icon -mr-3"
            aria-label="Menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <IconX aria-hidden="true" className="w-5 h-5" /> : <IconMenu2 aria-hidden="true" className="w-5 h-5" />}
          </button>
        </div>
      </div>

      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            id="mobile-menu"
            className="md:hidden border-t border-border bg-background"
          >
            <nav aria-label="Main" className="flex flex-col gap-1 page-gutter py-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={homePrefix + item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active === item.href ? "location" : undefined}
                  className="font-medium text-foreground underline-offset-8 decoration-2 aria-[current]:text-primary aria-[current]:underline hover:text-primary py-3 transition-colors duration-200"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://github.com/Blaze414"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-line mt-2"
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
