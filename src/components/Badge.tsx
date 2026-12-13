import type { ReactNode } from 'react';

export type BadgeVariant = 'neutral' | 'accent' | 'subtle';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-canvas-elevated text-ink-secondary border-line',
  accent: 'bg-accent-violet/10 text-ink-primary border-line-accent',
  subtle: 'bg-surface-hover text-ink-muted border-line',
};

export function Badge({ children, variant = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
