interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}

export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-12">
      <div className="mb-3 inline-flex items-center gap-2.5">
        <span className="h-px w-6 bg-gradient-accent" aria-hidden="true" />
        <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-secondary">
          {eyebrow}
        </span>
      </div>
      <h2
        id={id}
        className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">{description}</p>
      )}
    </div>
  );
}
