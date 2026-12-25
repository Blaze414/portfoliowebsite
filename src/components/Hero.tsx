import ParticleName from "./ParticleName";
import ResumePreview from "./ResumePreview";
import { Magnetic } from "./ui/magnetic";

const Hero = () => (
  <section className="relative min-h-[100svh] flex flex-col justify-center px-6 pt-24 pb-16 overflow-hidden">
    <div className="max-w-6xl mx-auto w-full">
      <ParticleName />

      <p className="font-display font-bold text-4xl md:text-5xl leading-none tracking-tight text-foreground mb-5">
        Software engineer, <span className="text-primary">open to roles worldwide</span>
      </p>
      <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mb-10 text-pretty">
        I build web and mobile apps, IoT systems, and native software for
        game consoles and phones other people have given up on.
      </p>

      <div className="flex items-center gap-4 flex-wrap">
        <Magnetic range={100} intensity={0.25}>
          <a
            href="#projects"
            className="inline-block px-6 py-3 rounded-sm bg-foreground text-background font-medium hover:bg-primary hover:text-primary-foreground active:scale-[0.96] transition-[background-color,color,scale] duration-200"
          >
            View projects
          </a>
        </Magnetic>
        <Magnetic range={100} intensity={0.25}>
          <a
            href="#contact"
            className="inline-block px-6 py-3 rounded-sm border border-border text-foreground font-medium hover:border-primary hover:text-primary active:scale-[0.96] transition-[border-color,color,scale] duration-200"
          >
            Get in touch
          </a>
        </Magnetic>
        <ResumePreview
          className="inline-block py-3 font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary hover:decoration-primary transition-colors duration-200"
        >
          Résumé (PDF)
        </ResumePreview>
      </div>
    </div>
  </section>
);

export default Hero;
