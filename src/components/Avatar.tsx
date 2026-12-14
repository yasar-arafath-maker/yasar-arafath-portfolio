import { motion } from 'framer-motion';

interface AvatarProps {
  name: string;
  initials: string;
  avatarUrl?: string;
  subtitle?: string;
  size?: 'md' | 'hero';
}

const sizeClasses = {
  md: 'w-28 aspect-[3/4] text-2xl',
  hero: 'w-64 sm:w-72 lg:w-[330px] xl:w-[360px] aspect-[3/4] text-5xl',
};

export function Avatar({ name, initials, avatarUrl, subtitle, size = 'hero' }: AvatarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto lg:mx-0"
    >
      {/* Animated atmospheric glow behind portrait */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.07, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-accent blur-2xl"
      />

      {/* Gentle levitating portrait card */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.025, rotate: 0.4 }}
        className={`relative overflow-hidden rounded-[1.5rem] border border-line-accent bg-surface p-1.5 shadow-glow ${sizeClasses[size]}`}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[1.15rem] bg-canvas-elevated">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={`${name} portrait`}
              width={540}
              height={720}
              loading="eager"
              className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
            />
          ) : (
            <div
              role="img"
              aria-label={`${name} initials avatar`}
              className="flex h-full w-full items-center justify-center font-display font-bold tracking-tight"
            >
              <span className="text-gradient-accent">{initials}</span>
            </div>
          )}

          {/* Soft studio vignette & bottom atmospheric blend + live academic tag */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[1.15rem] ring-1 ring-inset ring-ink-primary/15"
            style={{
              background:
                'radial-gradient(circle at 50% 40%, transparent 52%, rgba(10, 10, 15, 0.55) 100%)',
            }}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas via-canvas/70 to-transparent" />
          {subtitle && (
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas/85 px-3 py-2 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-success opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-status-success" />
                </span>
                <span className="text-xs font-medium text-ink-primary">{subtitle}</span>
              </div>
              <span className="font-mono text-[11px] text-ink-muted">2027</span>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
