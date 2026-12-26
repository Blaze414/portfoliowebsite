import type { ReactNode } from "react";
import Navbar from "./Navbar";

const PageShell = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen text-foreground">
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-3 focus:bg-foreground focus:text-background"
    >
      Skip to content
    </a>
    <Navbar />
    <main id="main" tabIndex={-1} className="outline-none">
      {children}
    </main>
    <footer className="page-gutter pb-8">
      <p className="page-column pt-8 border-t border-border text-sm text-muted-foreground">
        © 2026 Al Zadid Yusuf
      </p>
    </footer>
  </div>
);

export default PageShell;
