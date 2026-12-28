import { IconPlus } from "@tabler/icons-react";
import { projectGroups, type Project } from "@/data/projects";
import { ProjectLinks } from "./ProjectLinks";
import SectionHeading from "./SectionHeading";

const groupId = (name: string) => name.toLowerCase().replace(/ /g, "-");

const Cartridge = ({ project }: { project: Project }) => (
  <li>
    <details className="cartridge group">
      <summary>
        <span className="min-w-0 flex-1">
          <span className="block font-display max-[16rem]:font-sans max-[16rem]:text-sm font-semibold text-balance">{project.title}</span>
          <span className="block type-tech">{project.tech.slice(0, 2).join(", ")}</span>
        </span>
        <IconPlus aria-hidden="true" className="w-5 h-5 text-muted-foreground transition-transform duration-200 group-open:rotate-45" />
      </summary>
      <div className="px-4 pb-2">
        <p className="text-muted-foreground leading-relaxed text-pretty">{project.description}</p>
        <p className="type-tech mt-2">{project.tech.join(", ")}</p>
        <ProjectLinks project={project} />
      </div>
    </details>
  </li>
);

const Projects = () => (
  <section id="more-projects" className="page-section">
    <div className="page-column">
      <SectionHeading className="mb-6">More on the shelf</SectionHeading>

      <nav aria-label="Project groups" className="flex flex-wrap gap-x-6">
        {projectGroups.map((group) => (
          <a key={group.name} href={`#${groupId(group.name)}`} className="text-link">
            {group.name}
          </a>
        ))}
      </nav>

      {projectGroups.map((group) => (
        <div key={group.name} className="mt-10">
          <h3 id={groupId(group.name)} className="scroll-mt-24 type-group mb-4">{group.name}</h3>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 items-start">
            {group.projects.map((project) => (
              <Cartridge key={project.title} project={project} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
