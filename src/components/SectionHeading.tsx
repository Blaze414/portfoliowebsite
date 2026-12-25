import { motion } from "framer-motion";

const SectionHeading = ({ children }: { children: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="mb-12"
  >
    <h2 className="font-display text-5xl md:text-6xl font-extrabold tracking-tight">{children}</h2>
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
