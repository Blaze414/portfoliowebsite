import { Fragment } from "react";
import { useParams } from "react-router-dom";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import PageShell from "@/components/PageShell";
import { ProjectLinks } from "@/components/ProjectLinks";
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
            <IconArrowLeft aria-hidden="true" />
            All projects
          </a>
          <h1 className="mt-4 type-page">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-xl md:text-2xl leading-snug text-pretty">{study.tagline}</p>
          <p className="mt-6 type-tech">{project.tech.join(", ")}</p>
          <div className="mt-2">
            <ProjectLinks project={project} />
          </div>
          {project.image && (
            <img
              {...project.image}
              sizes="(min-width: 1200px) 1152px, calc(100vw - 3rem)"
              className="shared-screenshot mt-8 w-full h-auto border border-border rounded-sm"
            />
          )}

          <div className="mt-12">
            {study.sections.map(({ title, paragraphs, links, video }) => (
              <section key={title} className="grid md:grid-cols-[15rem_1fr] gap-x-8 gap-y-3 py-8 border-t border-border">
                <h2 className="type-group">{title}</h2>
                <div className="max-w-measure space-y-4 text-lg max-[16rem]:text-base leading-relaxed text-muted-foreground text-pretty">
                  {paragraphs.map((text, i) => (
                    <Fragment key={text}>
                      <p>{text}</p>
                      {video && i === 0 && (
                        <figure className="py-4">
                          <video
                            src={video.src}
                            poster={video.poster}
                            width={video.width}
                            height={video.height}
                            controls
                            playsInline
                            preload="none"
                            aria-label={video.caption}
                            className="w-full h-auto border border-border rounded-sm"
                          />
                          <figcaption className="mt-2 text-sm">{video.caption}</figcaption>
                        </figure>
                      )}
                    </Fragment>
                  ))}
                  {links && (
                    <div className="flex flex-wrap gap-x-6">
                      {links.map(({ text, href }) => (
                        <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="text-link">
                          {text}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>

          <a href={`/work/${next.slug}`} className="text-link">
            Next case study: {next.project}
            <IconArrowRight aria-hidden="true" />
          </a>
        </div>
      </article>
    </PageShell>
  );
};

export default CaseStudy;
