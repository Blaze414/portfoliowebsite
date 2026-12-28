import Machines from "./Machines";
import ResumePreview from "./ResumePreview";

const Hero = () => (
  <section className="page-gutter pt-24 pb-12">
    <div className="page-column grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-16 gap-y-10 items-center">
      <div>
        <h1 className="type-page">Al Zadid Yusuf</h1>
        <p className="type-statement mt-4 mb-4 text-balance">
          Software engineer, <span className="inline-block text-primary">open to roles worldwide</span>
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mb-8 text-pretty">
          I build web and mobile apps, IoT systems, and native software for
          game consoles and phones other people have given up on.
        </p>

        <div className="flex items-center gap-x-3 gap-y-3 flex-wrap">
            <ResumePreview className="btn-solid">View résumé</ResumePreview>
            <a href="#contact" className="btn-line">
              Get in touch
            </a>
        </div>
      </div>

      <Machines />
    </div>
  </section>
);

export default Hero;
