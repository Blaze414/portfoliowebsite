import { motion } from "framer-motion";

const SectionHeading = ({ children, className = "mb-12" }: { children: string; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={className}
  >
    <h2 className="type-section">{children}</h2>
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mt-4 h-px bg-border origin-left"
    />
  </motion.div>
);

export default SectionHeading;
