import SectionHeading from "./SectionHeading";

const experience = [
  {
    title: "Software Engineer Intern",
    place: "RTOLogic",
    dates: "May – Aug 2026",
    detail: "Tested RTO Radar and reported 300+ bugs, developed a knowledge base and blog, wrote client guides",
  },
  {
    title: "Research Assistant Intern",
    place: "Haemograph Pty",
    dates: "May – Sep 2024",
    detail: "Flutter mobile app, AWS Lambda, DynamoDB, Agile sprints",
  },
  {
    title: "Junior IT All Rounder Intern",
    place: "AAKonsult Pty",
    dates: "Feb – May 2024",
    detail: "Web apps, AWS (EC2, S3), CI/CD pipelines",
  },
];

const education = [
  { title: "Professional Year in Engineering", place: "Engineers Australia", dates: "Aug 2025 – Aug 2026" },
  { title: "B.Eng (Honours), Software", place: "Swinburne University of Technology", dates: "2021 – 2024" },
];

const Entries = ({ heading, entries }: { heading: string; entries: { title: string; place: string; dates: string; detail?: string }[] }) => (
  <div>
    <h3 className="type-subgroup mb-4">{heading}</h3>
    <ul className="space-y-6">
      {entries.map(({ title, place, dates, detail }) => (
        <li key={title} className="grid sm:grid-cols-[10rem_minmax(0,1fr)] gap-x-6 gap-y-1">
          <p className="text-muted-foreground tabular">{dates}</p>
          <div>
            <p className="font-semibold text-foreground">{title}</p>
            <p className="text-muted-foreground">{place}</p>
            {detail && <p className="text-muted-foreground mt-1 text-pretty">{detail}</p>}
          </div>
        </li>
      ))}
    </ul>
  </div>
);

const About = () => (
  <section id="about" className="page-section">
    <div className="page-column">
      <SectionHeading>Background</SectionHeading>

      <div className="grid lg:grid-cols-[7fr_5fr] gap-12 lg:gap-16">
        <div className="space-y-10">
          <Entries heading="Experience" entries={experience} />
          <Entries heading="Education" entries={education} />
        </div>

        <div className="max-w-measure space-y-4 text-muted-foreground leading-relaxed text-pretty">
          <p>
            I studied software engineering at Swinburne University of Technology. I've built web frontends,
            mobile apps, backend APIs, cloud services and IoT systems.
          </p>
          <p>
            I work with Next.js, TypeScript, Python, Flutter and AWS. I've also added Gemini and OpenAI to
            applications, and built embedded IoT systems with ESP32 and MQTT.
          </p>
          <p>
            Outside of that I work close to the hardware: a PS5 theme plugin, arcade emulators for
            Nintendo Switch, a Linux port for the Xiaomi 12 Pro, and new apps for BlackBerry and
            Windows phones.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default About;
