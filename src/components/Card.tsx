import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({ children, className = '', interactive = false }: CardProps) {
  if (interactive) {
    return (
      <motion.div
        whileHover={{ y: -5, transition: { type: 'spring', stiffness: 320, damping: 22 } }}
        className={`group rounded-card border border-line bg-surface shadow-card transition-colors duration-200 hover:border-line-accent hover:bg-surface-hover hover:shadow-glow ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={`rounded-card border border-line bg-surface shadow-card ${className}`}>
      {children}
    </div>
  );
}
