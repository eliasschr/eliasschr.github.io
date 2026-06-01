type SectionHeaderProps = {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
};

export function SectionHeader({ id, eyebrow, title, intro }: SectionHeaderProps) {
  return (
    <header className="section-header" aria-labelledby={`${id}-title`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={`${id}-title`}>{title}</h2>
      {intro ? <p>{intro}</p> : null}
    </header>
  );
}
