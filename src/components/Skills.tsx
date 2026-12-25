import { skillGroups } from "@/data/skills";
import SectionHeading from "./SectionHeading";

const Skills = () => (
  <section id="skills" className="py-16 md:py-28 px-6">
    <div className="max-w-6xl mx-auto">
      <SectionHeading>Tech stack</SectionHeading>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-10">
        {skillGroups.map((group) => (
          <div key={group.category}>
            <h3 className="font-semibold text-foreground mb-3">{group.category}</h3>
            <ul className="space-y-2 text-muted-foreground">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
