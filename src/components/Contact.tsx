import { motion } from "framer-motion";
import { IconBrandGithub, IconBrandLinkedin, IconBrandX, IconFileText, IconMail, IconWorld } from "@tabler/icons-react";
import CopyEmail from "./CopyEmail";
import ResumePreview from "./ResumePreview";

const email = "yusufalzadid@gmail.com";

const Contact = () => (
  <section id="contact" className="page-section">
    <div className="max-w-3xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="type-section mb-6">
          Let's talk
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-10 max-w-lg mx-auto text-balance">
          I'm looking for software engineering roles, with relocation or remote. Whether you have a question
          or just want to say hi, I'd love to hear from you.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-col sm:flex-row sm:flex-wrap lg:-mx-12 items-stretch sm:items-center justify-center gap-4 mb-12"
      >
        <div className="flex max-[16rem]:flex-col gap-3">
          <a href={`mailto:${email}`} className="btn-solid flex-1">
            <IconMail aria-hidden="true" />
            <span>yusufalzadid<wbr />@gmail.com</span>
          </a>
          <CopyEmail email={email} />
        </div>
        <a
          href="https://github.com/Blaze414"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-line"
        >
          <IconBrandGithub aria-hidden="true" />
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/al-zadid-yusuf-950a39264/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-line"
        >
          <IconBrandLinkedin aria-hidden="true" />
          LinkedIn
        </a>
        <a
          href="https://x.com/Al85685Al"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-line"
        >
          <IconBrandX aria-hidden="true" />
          X
        </a>
        <ResumePreview
          className="btn-line"
        >
          <IconFileText aria-hidden="true" />
          Résumé
        </ResumePreview>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex items-center justify-center gap-2 text-muted-foreground"
      >
        <IconWorld aria-hidden="true" />
        Open to roles worldwide
      </motion.div>
    </div>
  </section>
);

export default Contact;
