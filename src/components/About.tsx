import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const About = () => (
  <section id="about" className="py-16 md:py-28 px-6">
    <div className="max-w-6xl mx-auto">
      <SectionHeading>Background</SectionHeading>

      <div className="grid md:grid-cols-2 gap-12 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-5"
        >
          <p className="text-muted-foreground leading-relaxed">
            I'm a software engineer with a Bachelor of
            Engineering (Honours) in Software from Swinburne University of Technology.
            I love building real products end-to-end — from frontend interfaces and
            mobile apps to backend APIs, cloud services, and IoT systems.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            My experience spans Next.js, TypeScript, Python, Flutter, and AWS. I've
            integrated AI tools like Gemini and OpenAI into practical, user-focused
            applications and worked on embedded IoT systems with ESP32 and MQTT.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Outside of that I work close to the hardware: a PS5 theme plugin, arcade
            emulators for Nintendo Switch, a Linux port for the Xiaomi 12 Pro, and new
            apps for BlackBerry and Windows phones.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            I thrive in fast-moving teams where communication, problem-solving, and
            independent execution matter. I'm driven by curiosity and the excitement
            of turning ideas into functioning products.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-8"
        >
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight mb-4">Experience</h3>
            <div className="space-y-4">
              <div className="border-l-2 border-border pl-4">
                <p className="font-medium text-foreground">
                  Software Engineer Intern
                </p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  RTOLogic · May – Aug 2026
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Tested RTO Radar and reported 300+ bugs, developed a knowledge base and blog, wrote client guides
                </p>
              </div>
              <div className="border-l-2 border-border pl-4">
                <p className="font-medium text-foreground">
                  Research Assistant Intern
                </p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Haemograph Pty · May – Sep 2024
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Flutter mobile app, AWS Lambda, DynamoDB, Agile sprints
                </p>
              </div>
              <div className="border-l-2 border-border pl-4">
                <p className="font-medium text-foreground">
                  Junior IT All Rounder Intern
                </p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  AAKonsult Pty · Feb – May 2024
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Web apps, AWS (EC2, S3), CI/CD pipelines
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight mb-4">Education</h3>
            <div className="space-y-4">
            <div className="border-l-2 border-border pl-4">
              <p className="font-medium text-foreground">
                Professional Year in Engineering
              </p>
              <p className="text-sm text-muted-foreground mt-0.5">
                Engineers Australia · Aug 2025 – Aug 2026
              </p>
            </div>
            <div className="border-l-2 border-border pl-4">
              <p className="font-medium text-foreground">
                B.Eng (Honours) — Software
              </p>
              <p className="text-sm text-muted-foreground mt-0.5">
                Swinburne University of Technology · 2021 – 2024
              </p>
            </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;
