import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({ children, className = '', interactive = false }: CardProps) {
  return (
    <div
      className={`rounded-card border border-line bg-surface shadow-card ${
        interactive
          ? 'transition-colors duration-200 hover:border-line-accent hover:bg-surface-hover'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
