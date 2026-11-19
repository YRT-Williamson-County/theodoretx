type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  id: string;
};

// Red eyebrow label over a navy section heading. The id labels the section.
export const SectionHeader = ({ eyebrow, title, id }: SectionHeaderProps) => (
  <header>
    <p className="eyebrow text-secondary">{eyebrow}</p>
    <h2 id={id} className="section-title mt-3">
      {title}
    </h2>
  </header>
);
