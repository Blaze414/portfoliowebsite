import { useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PageShell from "@/components/PageShell";
import { ProjectLinks, linkClass } from "@/components/Projects";
import { caseStudies } from "@/data/caseStudies";
import { featuredProjects } from "@/data/projects";
import NotFound from "./NotFound";

const CaseStudy = () => {
  const { slug } = useParams();
  const index = caseStudies.findIndex((c) => c.slug === slug);
  const study = caseStudies[index];
  const project = featuredProjects.find((p) => p.title === study?.project);
  if (!study || !project) return <NotFound />;
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <PageShell>
      <article className="px-6 pt-24 md:pt-28 pb-16">
        <div className="max-w-6xl mx-auto">
          <a href="/#projects" className={linkClass}>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All projects
          </a>
          <h1 className="mt-4 font-display text-5xl md:text-7xl font-extrabold tracking-tight">{project.title}</h1>
          <p className="mt-4 max-w-[45ch] text-xl md:text-2xl leading-snug text-pretty">{study.tagline}</p>
          <p className="mt-6 font-mono text-[13px] leading-relaxed text-muted-foreground">{project.tech.join(", ")}</p>
          <div className="mt-2">
            <ProjectLinks project={project} />
          </div>
          <img {...project.image} className="mt-8 mb-12 w-full h-auto border border-border" />

          {study.sections.map(({ title, paragraphs, link }) => (
            <section key={title} className="grid md:grid-cols-[15rem_1fr] gap-x-8 gap-y-3 py-8 border-t border-border">
              <h2 className="font-display text-3xl font-bold tracking-tight">{title}</h2>
              <div className="max-w-[65ch] space-y-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                {paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                {link && (
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {link.text}
                  </a>
                )}
              </div>
            </section>
          ))}

          <a href={`/work/${next.slug}`} className={linkClass}>
            Next case study: {next.project}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </article>
    </PageShell>
  );
};

export default CaseStudy;
