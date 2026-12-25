import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

const Index = () => (
  <div className="min-h-screen text-foreground">
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-3 focus:bg-foreground focus:text-background"
    >
      Skip to content
    </a>
    <Navbar />
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Certifications />
      <Contact />
    </main>
    <footer className="px-6 pb-8">
      <p className="max-w-6xl mx-auto pt-8 border-t border-border text-sm text-muted-foreground">
        © 2026 Al Zadid Yusuf
      </p>
    </footer>
  </div>
);

export default Index;
