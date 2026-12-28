import type { ReactNode } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { IconDeviceLaptop, IconDeviceMobile, IconDeviceNintendo, IconKeyboard, createReactComponent } from "@tabler/icons-react";
import { featuredProjects, type FeaturedProject } from "@/data/projects";
import { CaseStudyLink, ProjectLinks } from "./ProjectLinks";

/** Tabler has no PlayStation mark. This one is from Simple Icons (CC0). */
const IconPlaystation = createReactComponent("filled", "brand-playstation", "BrandPlaystation", [
  ["path", { d: "M8.984 2.596v17.547l3.915 1.261V6.688c0-.69.304-1.151.794-.991.636.18.76.814.76 1.505v5.875c2.441 1.193 4.362-.002 4.362-3.152 0-3.237-1.126-4.675-4.438-5.827-1.307-.448-3.728-1.186-5.39-1.502zm4.656 16.241l6.296-2.275c.715-.258.826-.625.246-.818-.586-.192-1.637-.139-2.357.123l-4.205 1.5V14.98l.24-.085s1.201-.42 2.913-.615c1.696-.18 3.785.03 5.437.661 1.848.601 2.04 1.472 1.576 2.072-.465.6-1.622 1.036-1.622 1.036l-8.544 3.107V18.86zM1.807 18.6c-1.9-.545-2.214-1.668-1.352-2.32.801-.586 2.16-1.052 2.16-1.052l5.615-2.013v2.313L4.205 17c-.705.271-.825.632-.239.826.586.195 1.637.15 2.343-.12L8.247 17v2.074c-.12.03-.256.044-.39.073-1.939.331-3.996.196-6.038-.479z", key: "mark" }],
]);

const keys = [..."QWERTYUIOPASDFGHJKL⌫⇧ZXCVBNM.↵"];

/** The drawing around each screenshot. The shapes are generic and carry no maker's logo. */
const machines: Record<FeaturedProject["machine"], { icon: typeof IconKeyboard; name: string; draw: (screen: ReactNode) => ReactNode }> = {
  PS5: { icon: IconPlaystation, name: "tv", draw: (screen) => <div className="machine-case">{screen}</div> },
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
