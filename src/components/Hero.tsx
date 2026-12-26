import ParticleName from "./ParticleName";
import ResumePreview from "./ResumePreview";
import { Magnetic } from "./ui/magnetic";

const Hero = () => (
  <section className="relative min-h-[100svh] flex flex-col justify-center page-gutter pt-24 pb-16 overflow-hidden">
    <div className="page-column">
      <ParticleName />

      <p className="type-statement mb-6">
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
            className="btn-solid"
          >
            View projects
          </a>
        </Magnetic>
        <Magnetic range={100} intensity={0.25}>
          <a
            href="#contact"
            className="btn-line"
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
