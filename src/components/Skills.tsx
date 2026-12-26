import { skillGroups } from "@/data/skills";
import SectionHeading from "./SectionHeading";

const Skills = () => (
  <section id="skills" className="page-section">
    <div className="page-column">
      <SectionHeading>Tech stack</SectionHeading>
      <div className="grid min-[18rem]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-10">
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
