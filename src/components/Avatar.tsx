interface AvatarProps {
  name: string;
  initials: string;
  avatarUrl?: string;
  size?: 'md' | 'lg';
}

const sizeClasses = {
  md: 'h-20 w-20 text-xl',
  lg: 'h-32 w-32 sm:h-40 sm:w-40 text-3xl sm:text-4xl',
};

export function Avatar({ name, initials, avatarUrl, size = 'lg' }: AvatarProps) {
  if (avatarUrl) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-line-accent bg-surface p-1 shadow-glow ${sizeClasses[size]}`}
      >
        <img
          src={avatarUrl}
          alt={`${name} portrait`}
          width={540}
          height={720}
          loading="eager"
          className="h-full w-full rounded-xl object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${name} initials avatar`}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-2xl border border-line-accent bg-surface font-display font-bold tracking-tight shadow-glow ${sizeClasses[size]}`}
    >
      <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-accent opacity-15" />
      <span className="relative text-gradient-accent">{initials}</span>
    </div>
  );
}
