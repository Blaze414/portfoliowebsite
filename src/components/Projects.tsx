import { motion } from "framer-motion";
import { ExternalLink, FileText, Github } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { featuredProjects, projectGroups, type FeaturedProject, type Project } from "@/data/projects";
import SectionHeading from "./SectionHeading";
import { Spotlight } from "./ui/spotlight";

export const linkClass =
  "inline-flex items-center gap-1.5 min-h-11 text-sm font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary hover:decoration-primary transition-colors duration-200";

export const ProjectLinks = ({ project }: { project: Project }) => (
  <div className="flex flex-wrap gap-x-5">
    {project.github && (
      <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <Github className="w-4 h-4" aria-hidden="true" />
        Source<span className="sr-only"> for {project.title}</span>
      </a>
    )}
    {project.site && (
      <a href={project.site.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <ExternalLink className="w-4 h-4" aria-hidden="true" />
        {project.site.label}<span className="sr-only"> for {project.title}</span>
      </a>
    )}
  </div>
);

const groupId = (name: string) => name.toLowerCase().replace(/ /g, "-");

const FeaturedCard = ({ project, index, lead }: { project: FeaturedProject; index: number; lead: boolean }) => {
  const study = caseStudies.find((c) => c.project === project.title);
  return (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay: lead ? 0 : (index - 1) * 0.08 }}
    className={`group spec-card transition-colors duration-200 hover:border-primary/60 ${
      lead ? "md:col-span-3" : ""
    }`}
  >
    <span className="crosshair !absolute -top-[5px] -left-[5px] z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
    <div className={`relative overflow-hidden h-full flex flex-col ${lead ? "md:grid md:grid-cols-[3fr_2fr]" : ""}`}>
      <Spotlight size={260} />
      <img
        {...project.image}
        loading="lazy"
        decoding="async"
        className={`w-full aspect-[16/10] object-cover object-top border-b border-border ${
          lead ? "md:h-full md:border-b-0 md:border-r" : ""
        }`}
      />
      <div className={`relative flex flex-col flex-1 p-6 ${lead ? "md:p-8 md:justify-center" : ""}`}>
        <h3 className={`font-semibold tracking-tight text-foreground mb-3 ${lead ? "text-2xl" : "text-xl"}`}>
          {project.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-4 text-pretty">{project.description}</p>
        <p className="font-mono text-[13px] leading-relaxed text-muted-foreground mb-3">{project.tech.join(", ")}</p>
        <div className={`flex flex-wrap gap-x-5 ${lead ? "" : "mt-auto"}`}>
          {study && (
            <a href={`/work/${study.slug}`} className={linkClass}>
              <FileText className="w-4 h-4" aria-hidden="true" />
              Case study<span className="sr-only"> for {project.title}</span>
            </a>
          )}
          <ProjectLinks project={project} />
        </div>
      </div>
    </div>
  </motion.article>
  );
};

const ProjectRow = ({ project }: { project: Project }) => (
  <li className="grid md:grid-cols-[15rem_1fr_13rem] gap-x-8 gap-y-2 py-5 border-t border-border">
    <h4 className="font-semibold text-foreground text-balance">{project.title}</h4>
    <div>
      <p className="text-muted-foreground leading-relaxed max-w-[65ch] text-pretty">{project.description}</p>
      <p className="font-mono text-[13px] leading-relaxed text-muted-foreground mt-2">{project.tech.join(", ")}</p>
    </div>
    <div className="md:-mt-2.5">
      <ProjectLinks project={project} />
    </div>
  </li>
);

const Projects = () => (
  <section id="projects" className="py-16 md:py-28 px-6">
    <div className="max-w-6xl mx-auto">
      <SectionHeading>Things I've built</SectionHeading>

      <nav aria-label="Project groups" className="-mt-6 mb-8 flex flex-wrap gap-x-6">
        {projectGroups.map((group) => (
          <a key={group.name} href={`#${groupId(group.name)}`} className={linkClass}>
            {group.name}
          </a>
        ))}
      </nav>

      <div className="grid md:grid-cols-3 gap-4">
        {featuredProjects.map((project, i) => (
          <FeaturedCard key={project.title} project={project} index={i} lead={i === 0} />
        ))}
      </div>

      {projectGroups.map((group) => (
        <div key={group.name} className="mt-16">
          <h3 id={groupId(group.name)} className="scroll-mt-24 font-display text-3xl font-bold tracking-tight mb-4">{group.name}</h3>
          <ul className="border-b border-border">
            {group.projects.map((project) => (
              <ProjectRow key={project.title} project={project} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
