import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  rightSlot?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  rightSlot,
}: SectionHeadingProps) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-9 lg:flex-row lg:items-end">
      <div className="max-w-2xl">
        <div className="mb-2.5 inline-flex items-center gap-2.5">
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="h-[2px] w-8 origin-left rounded-full bg-gradient-accent"
          />
          <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-secondary">
            {eyebrow}
          </span>
        </div>
        <h2
          id={id}
          className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl lg:text-4xl"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
