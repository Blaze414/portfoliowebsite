import type { MouseEvent } from "react";
import { motion } from "framer-motion";
import { IconBrandGithub, IconExternalLink, IconFileText } from "@tabler/icons-react";
import { caseStudies } from "@/data/caseStudies";
import { featuredProjects, projectGroups, type FeaturedProject, type Project } from "@/data/projects";
import SectionHeading from "./SectionHeading";
import { Spotlight } from "./ui/spotlight";

export const ProjectLinks = ({ project }: { project: Project }) => (
  <div className="flex flex-wrap gap-x-6">
    {project.github && (
      <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-link">
        <IconBrandGithub aria-hidden="true" />
        Source<span className="sr-only"> for {project.title}</span>
      </a>
    )}
    {project.site && (
      <a href={project.site.url} target="_blank" rel="noopener noreferrer" className="text-link">
        <IconExternalLink aria-hidden="true" />
        {project.site.label}<span className="sr-only"> for {project.title}</span>
      </a>
    )}
  </div>
);

/** The clicked card's screenshot grows into the one on the case study. Only one image per page may have the class. */
const shareScreenshot = (e: MouseEvent<HTMLAnchorElement>) => {
  document.querySelector("#projects .shared-screenshot")?.classList.remove("shared-screenshot");
  e.currentTarget.closest("article")?.querySelector("img")?.classList.add("shared-screenshot");
};

const CaseStudyLink = ({ project }: { project: Project }) => {
  const study = caseStudies.find((c) => c.project === project.title);
  return study ? (
    <a href={`/work/${study.slug}`} onClick={shareScreenshot} className="text-link">
      <IconFileText aria-hidden="true" />
      Case study<span className="sr-only"> for {project.title}</span>
    </a>
  ) : null;
};

const groupId = (name: string) => name.toLowerCase().replace(/ /g, "-");

const FeaturedCard = ({ project, index, lead }: { project: FeaturedProject; index: number; lead: boolean }) => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay: lead ? 0 : (index - 1) * 0.08 }}
    className={`group spec-card transition-colors duration-200 hover:border-primary/60 ${
      lead ? "lg:col-span-3" : ""
    }`}
  >
    <span className="crosshair !absolute -top-[5px] -left-[5px] z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
    <div className={`relative overflow-hidden h-full flex flex-col md:grid md:grid-cols-2 ${lead ? "lg:grid-cols-[3fr_2fr]" : "lg:flex"}`}>
      <Spotlight size={260} />
      <img
        {...project.image}
        sizes={`(min-width: 1024px) ${lead ? "690px" : "370px"}, (min-width: 768px) 50vw, calc(100vw - 3rem)`}
        loading="lazy"
        decoding="async"
        className={`w-full aspect-[16/10] object-cover object-left-top border-b border-border md:h-full md:border-b-0 md:border-r ${
          lead ? "" : "lg:h-auto lg:border-b lg:border-r-0"
        }`}
      />
      <div className={`relative flex flex-col flex-1 p-6 max-[16rem]:px-2 md:justify-center ${lead ? "lg:p-8" : "lg:justify-start"}`}>
        <h3 className={`font-semibold tracking-tight text-foreground mb-3 ${lead ? "text-2xl" : "text-xl"}`}>
          {project.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-4 text-pretty">{project.description}</p>
        <p className="type-tech mb-3">{project.tech.join(", ")}</p>
        <div className={`flex flex-wrap gap-x-6 ${lead ? "" : "lg:mt-auto"}`}>
          <CaseStudyLink project={project} />
          <ProjectLinks project={project} />
        </div>
      </div>
    </div>
  </motion.article>
);

const ProjectRow = ({ project }: { project: Project }) => (
  <li className="grid md:grid-cols-[15rem_1fr] lg:grid-cols-[15rem_1fr_13rem] gap-x-8 gap-y-2 py-6 border-t border-border">
    <h4 className="font-semibold text-foreground text-balance">{project.title}</h4>
    <div>
      <p className="text-muted-foreground leading-relaxed max-w-measure text-pretty">{project.description}</p>
      <p className="type-tech mt-2">{project.tech.join(", ")}</p>
    </div>
    <div className="md:col-start-2 lg:col-start-3 lg:-mt-2.5">
      <CaseStudyLink project={project} />
      <ProjectLinks project={project} />
    </div>
  </li>
);

const Projects = () => (
  <section id="projects" className="page-section">
    <div className="page-column">
      <SectionHeading className="mb-6">Things I've built</SectionHeading>

      <nav aria-label="Project groups" className="mb-8 flex flex-wrap gap-x-6">
        {projectGroups.map((group) => (
          <a key={group.name} href={`#${groupId(group.name)}`} className="text-link">
            {group.name}
          </a>
        ))}
      </nav>

      <div className="grid lg:grid-cols-3 gap-4">
        {featuredProjects.map((project, i) => (
          <FeaturedCard key={project.title} project={project} index={i} lead={i === 0} />
        ))}
      </div>

      {projectGroups.map((group) => (
        <div key={group.name} className="mt-16">
          <h3 id={groupId(group.name)} className="scroll-mt-24 type-group mb-4">{group.name}</h3>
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
