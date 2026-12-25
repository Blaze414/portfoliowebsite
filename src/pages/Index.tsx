import { useEffect } from "react";
import PageShell from "@/components/PageShell";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

const Index = () => {
  // Arriving from another page, the browser can look for the section before React has drawn it.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <PageShell>
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Certifications />
      <Contact />
    </PageShell>
  );
};

export default Index;
