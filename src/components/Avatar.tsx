interface AvatarProps {
  name: string;
  initials: string;
  avatarUrl?: string;
  size?: 'md' | 'lg';
}

const sizeClasses = {
  md: 'h-16 w-16 text-xl',
  lg: 'h-24 w-24 sm:h-28 sm:w-28 text-2xl sm:text-3xl',
};

export function Avatar({ name, initials, avatarUrl, size = 'lg' }: AvatarProps) {
  if (avatarUrl) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-line-accent bg-surface p-0.5 ${sizeClasses[size]}`}
      >
        <img
          src={avatarUrl}
          alt={name}
          width={112}
          height={112}
          className="h-full w-full rounded-[14px] object-cover"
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
