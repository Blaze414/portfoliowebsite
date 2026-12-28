const SectionHeading = ({ children, className = "mb-12" }: { children: string; className?: string }) => (
  <h2 className={`type-section border-b border-border pb-4 ${className}`}>{children}</h2>
);

export default SectionHeading;
