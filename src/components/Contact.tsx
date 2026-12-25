import { motion } from "framer-motion";
import { Mail, MapPin, Github, Linkedin, FileText } from "lucide-react";
import ResumePreview from "./ResumePreview";

const Contact = () => (
  <section id="contact" className="py-16 md:py-28 px-6">
    <div className="max-w-3xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-display text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          Let's talk
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-10 max-w-lg mx-auto">
          I'm looking for software engineering roles, with relocation or remote. Whether you have a question
          or just want to say hi, I'd love to hear from you.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-col sm:flex-row sm:flex-wrap lg:-mx-12 items-center justify-center gap-4 mb-12"
      >
        <a
          href="mailto:yusufalzadid@gmail.com"
          className="flex items-center gap-2 px-6 py-3 bg-foreground text-background font-medium rounded-sm hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
        >
          <Mail className="w-4 h-4" />
          yusufalzadid@gmail.com
        </a>
        <a
          href="https://github.com/Blaze414"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 border border-border text-foreground font-medium rounded-sm hover:border-primary hover:text-primary transition-colors duration-200"
        >
          <Github className="w-4 h-4" />
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/al-zadid-yusuf-950a39264/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 border border-border text-foreground font-medium rounded-sm hover:border-primary hover:text-primary transition-colors duration-200"
        >
          <Linkedin className="w-4 h-4" />
          LinkedIn
        </a>
        <a
          href="https://x.com/Al85685Al"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 border border-border text-foreground font-medium rounded-sm hover:border-primary hover:text-primary transition-colors duration-200"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          X
        </a>
        <ResumePreview
          className="flex items-center gap-2 px-6 py-3 border border-border text-foreground font-medium rounded-sm hover:border-primary hover:text-primary transition-colors duration-200"
        >
          <FileText className="w-4 h-4" />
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
        <MapPin className="w-3.5 h-3.5" />
        Open to roles worldwide
      </motion.div>
    </div>
  </section>
);

export default Contact;
