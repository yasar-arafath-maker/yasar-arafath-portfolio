import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    to?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<LinkProps, 'className'> & {
    to: string;
    href?: undefined;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-accent text-ink-primary font-semibold shadow-glow hover:opacity-95 border border-transparent',
  secondary:
    'bg-surface text-ink-primary font-medium border border-line-strong hover:bg-surface-hover hover:border-line-accent',
  ghost:
    'bg-transparent text-ink-secondary font-medium border border-transparent hover:text-ink-primary hover:bg-surface',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3 text-sm sm:text-base rounded-xl gap-2',
};

const disabledStyles =
  'opacity-50 cursor-not-allowed pointer-events-none select-none shadow-none';

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', children, className = '' } = props;
  const baseClass =
    'inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none';

  if ('to' in props && props.to !== undefined) {
    const { to, variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
    void _v;
    void _s;
    void _c;
    void _ch;
    return (
      <Link
        to={to}
        className={`${baseClass} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const { href, variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
    void _v;
    void _s;
    void _c;
    void _ch;
    return (
      <a
        href={href}
        className={`${baseClass} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    className: _c,
    children: _ch,
    disabled,
    type = 'button',
    ...rest
  } = props;
  void _v;
  void _s;
  void _c;
  void _ch;

  return (
    <button
      type={type}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      className={`${baseClass} ${variantStyles[variant]} ${sizeStyles[size]} ${
        disabled ? disabledStyles : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
