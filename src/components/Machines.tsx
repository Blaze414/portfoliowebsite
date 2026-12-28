import type { ReactNode } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { IconDeviceLaptop, IconDeviceMobile, IconDeviceNintendo, IconDeviceTv, IconKeyboard } from "@tabler/icons-react";
import { featuredProjects, type FeaturedProject } from "@/data/projects";
import { CaseStudyLink, ProjectLinks } from "./ProjectLinks";

const keys = [..."QWERTYUIOPASDFGHJKL⌫⇧ZXCVBNM.↵"];

/** The drawing around each screenshot. The shapes are generic and carry no maker's logo. */
const machines: Record<FeaturedProject["machine"], { icon: typeof IconDeviceTv; name: string; draw: (screen: ReactNode) => ReactNode }> = {
  PS5: { icon: IconDeviceTv, name: "tv", draw: (screen) => <div className="machine-case">{screen}</div> },
  Browser: { icon: IconDeviceLaptop, name: "laptop", draw: (screen) => <div className="machine-case">{screen}</div> },
  Switch: {
    icon: IconDeviceNintendo,
    name: "handheld",
    draw: (screen) => (
      <>
        <i />
        <div className="machine-case">{screen}</div>
        <i />
      </>
    ),
  },
  BlackBerry: {
    icon: IconKeyboard,
    name: "keyboard-phone",
    draw: (screen) => (
      <div className="machine-case">
        {screen}
        <div className="machine-buttons" aria-hidden="true">
          <i /><i /><i /><i /><i />
        </div>
        <div className="machine-keys" aria-hidden="true">
          {keys.map((key) => <i key={key}>{key}</i>)}
        </div>
      </div>
    ),
  },
  Xiaomi: { icon: IconDeviceMobile, name: "phone", draw: (screen) => <div className="machine-case">{screen}</div> },
};

/** A picker of machines. Every project stays in the page, stacked in one place, so switching never moves the layout. */
const Machines = () => (
  <Tabs.Root defaultValue={featuredProjects[0].machine} id="projects" className="machines scroll-mt-24">
    <Tabs.List aria-label="Projects by the machine they run on" className="machine-picker">
      {featuredProjects.map(({ machine }) => {
        const { icon: Icon } = machines[machine];
        return (
          <Tabs.Trigger key={machine} value={machine} className="machine-tab">
            <Icon aria-hidden="true" className="w-6 h-6" />
            {machine}
          </Tabs.Trigger>
        );
      })}
    </Tabs.List>

    {featuredProjects.map((project, i) => {
      const { name, draw } = machines[project.machine];
      const { src, alt, width, height, style } = project.screen ?? project.image;
      return (
        <Tabs.Content key={project.machine} value={project.machine} forceMount asChild>
          <article className="machine-panel">
            <div className="machine-stage">
              <div className={`machine machine-${name}`}>
                {draw(
                  <img
                    {...{ src, alt, width, height, style }}
                    srcSet={project.screen ? undefined : project.image.srcSet}
                    sizes="(min-width: 64rem) 640px, 90vw"
                    loading={i ? "lazy" : "eager"}
                    decoding="async"
                  />
                )}
              </div>
            </div>
            <div className="machine-caption">
              <h2 className="type-subgroup mb-2">{project.title}</h2>
              <p className="text-muted-foreground leading-relaxed max-w-measure text-pretty">{project.description}</p>
              <p className="type-tech mt-2">{project.tech.join(", ")}</p>
              <div className="flex flex-wrap gap-x-6">
                <CaseStudyLink project={project} />
                <ProjectLinks project={project} />
              </div>
            </div>
          </article>
        </Tabs.Content>
      );
    })}
  </Tabs.Root>
);

export default Machines;
