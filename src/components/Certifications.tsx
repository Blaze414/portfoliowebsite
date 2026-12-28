import SectionHeading from "./SectionHeading";

interface Certification {
  name: string;
  issuer: string;
  link?: string;
}

const certifications: Certification[] = [
  { name: "AWS Well-Architected Foundations", issuer: "Amazon Web Services", link: "https://www.credly.com/badges/79c99ccf-e29c-433d-9f5b-dc46a2b76535/linked_in_profile" },
  { name: "Career Essentials in GitHub Professional Certificate", issuer: "GitHub", link: "https://www.linkedin.com/learning/certificates/821fe681507926cc2a59ed52a6ed0f81696845b609b9135504d0a861206b85f0?trk=flagship-lil_details_mobile_certification" },
  { name: "Developing AI Applications with Python and Flask", issuer: "IBM", link: "https://coursera.org/verify/7W6V9GHPD9NS" },
  { name: "AWS Essential Training for Developers", issuer: "LinkedIn", link: "https://www.linkedin.com/learning/certificates/4c8b83f66ac3bbc4889b2e4b44c71467b909143ddac643db94bcd44e9101f186?trk=flagship-lil_details_mobile_certification" },
  { name: "Atlassian Agile Project Management Professional Certificate", issuer: "Atlassian", link: "https://www.linkedin.com/learning/certificates/b74369aace0972b7f22b26662721d3d47cd37de71ccb08b46613eb3af953aa84?trk=flagship-lil_details_mobile_certification" },
  { name: "Azure Spark Databricks Essential Training", issuer: "LinkedIn", link: "https://www.linkedin.com/learning/certificates/b9b376e97afd098e5cd53f005562cada831c5a74b7af5853c91da03234fab28a?trk=flagship-lil_details_mobile_certification" },
  { name: "Career Essentials in Generative AI", issuer: "Microsoft", link: "https://www.linkedin.com/learning/certificates/39bcaf96979cd40c29eb6203e5e15150bbbcc86be37a02816731c7f303f67bd1?trk=flagship-lil_details_mobile_certification" },
  { name: "Getting Started with Microsoft Azure", issuer: "LinkedIn", link: "https://www.linkedin.com/learning/certificates/7ad37f35232e67e5a82b1cdd6c49269c232f039a17fddef39e421c3fe7aa8ab7?trk=flagship-lil_details_mobile_certification" },
  { name: "Salesforce Essential Training", issuer: "LinkedIn", link: "https://www.linkedin.com/learning/certificates/344f8123c04544a4aa4ee4fb231d9debb0c0b2713b938d0b6a5a9bdb00e17f00?trk=flagship-lil_details_mobile_certification" },
];

const Certifications = () => (
  <section id="certifications" className="page-section">
    <div className="page-column">
      <SectionHeading>Credentials</SectionHeading>

      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
        {certifications.map(({ name, issuer, link }) => (
          <li key={name}>
            {link ? (
              <a href={link} target="_blank" rel="noopener noreferrer" className="text-link text-base">
                {name}
              </a>
            ) : (
              <p className="font-semibold text-foreground">{name}</p>
            )}
            <p className="text-sm text-muted-foreground">{issuer}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Certifications;
