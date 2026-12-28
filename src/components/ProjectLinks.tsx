import type { MouseEvent } from "react";
import { IconBrandGithub, IconExternalLink, IconFileText } from "@tabler/icons-react";
import { caseStudies } from "@/data/caseStudies";
import type { Project } from "@/data/projects";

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

/** The screenshot beside the link grows into the one on the case study. Only one image per page may have the class. */
const shareScreenshot = (e: MouseEvent<HTMLAnchorElement>) => {
  document.querySelector(".shared-screenshot")?.classList.remove("shared-screenshot");
  e.currentTarget.closest("article")?.querySelector("img")?.classList.add("shared-screenshot");
};

export const CaseStudyLink = ({ project }: { project: Project }) => {
  const study = caseStudies.find((c) => c.project === project.title);
  return study ? (
    <a href={`/work/${study.slug}`} onClick={shareScreenshot} className="text-link">
      <IconFileText aria-hidden="true" />
      Case study<span className="sr-only"> for {project.title}</span>
    </a>
  ) : null;
};
