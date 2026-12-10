const SectionHeading = ({ index, title, className = "" }) => (
  <div className={`reveal mb-14 flex items-start justify-between gap-6 border-t border-rule pt-6 md:mb-20 ${className}`}>
    <h2 className="max-w-[18ch] text-balance font-serif text-5xl leading-[1] md:text-7xl">{title}</h2>
    <span aria-hidden="true" className="pt-2 font-mono text-xs text-accent">{index}</span>
  </div>
);

export default SectionHeading;
