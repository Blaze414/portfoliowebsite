import { useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PageShell from "@/components/PageShell";
import { ProjectLinks } from "@/components/Projects";
import { caseStudies } from "@/data/caseStudies";
import { allProjects } from "@/data/projects";
import NotFound from "./NotFound";

const CaseStudy = () => {
  const { slug } = useParams();
  const index = caseStudies.findIndex((c) => c.slug === slug);
  const study = caseStudies[index];
  const project = allProjects.find((p) => p.title === study?.project);
  if (!study || !project) return <NotFound />;
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <PageShell>
      <article className="page-gutter pt-24 pb-16">
        <div className="page-column">
          <a href="/#projects" className="text-link">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All projects
          </a>
          <h1 className="mt-4 type-page">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-xl md:text-2xl leading-snug text-pretty">{study.tagline}</p>
          <p className="mt-6 type-tech">{project.tech.join(", ")}</p>
          <div className="mt-2">
            <ProjectLinks project={project} />
          </div>
          {project.image && (
            <img {...project.image} className="mt-8 w-full h-auto border border-border rounded-sm" />
          )}

          <div className="mt-12">
            {study.sections.map(({ title, paragraphs, link }) => (
              <section key={title} className="grid md:grid-cols-[15rem_1fr] gap-x-8 gap-y-3 py-8 border-t border-border">
                <h2 className="type-group">{title}</h2>
                <div className="max-w-measure space-y-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                  {paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                  {link && (
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-link">
                      {link.text}
                    </a>
                  )}
                </div>
              </section>
            ))}
          </div>

          <a href={`/work/${next.slug}`} className="text-link">
            Next case study: {next.project}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </article>
    </PageShell>
  );
};

export default CaseStudy;
