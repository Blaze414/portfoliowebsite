import { IconBrandGithub, IconBrandLinkedin, IconBrandX, IconFileText, IconMail } from "@tabler/icons-react";
import CopyEmail from "./CopyEmail";
import ResumePreview from "./ResumePreview";

const email = "yusufalzadid@gmail.com";

const Contact = () => (
  <section id="contact" className="dark page-section band">
    <div className="page-column">
      <h2 className="type-section mb-6">Contact</h2>
      <p className="text-muted-foreground leading-relaxed mb-8 max-w-measure text-pretty">
        I'm looking for software engineering roles, with relocation or remote.
      </p>

      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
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
      </div>
          </div>
  </section>
);

export default Contact;