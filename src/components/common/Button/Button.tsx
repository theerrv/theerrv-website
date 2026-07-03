/**
 * Button
 * ------
 * Purpose:
 *   The single button primitive for the whole app. It can render as a real
 *   <button>, an internal router <Link>, or an external <a> — while looking
 *   identical — so calls-to-action stay visually consistent regardless of
 *   what they do.
 *
 * Props:
 *   - variant: visual style ('primary' | 'secondary' | 'outline' | 'ghost').
 *   - size: 'sm' | 'md' | 'lg'.
 *   - to?: internal route -> renders a react-router <Link>.
 *   - href?: external URL -> renders an <a> (adds safe rel/target).
 *   - (no to/href) -> renders a native <button> (accepts onClick, type, etc.).
 *   - fullWidth?: stretch to container width.
 *   - leftIcon / rightIcon?: optional icon nodes.
 *
 * Responsibilities:
 *   - Own all button styling in one place (DRY).
 *   - Stay accessible: focus ring inherited from global styles; disabled state
 *     handled for the native-button case.
 *
 * Developer notes:
 *   - Styling is data-driven via the `variantStyles` / `sizeStyles` maps —
 *     add a new look by adding a key, not by editing JSX.
 */
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Discriminated by which of `to` / `href` is present. */
type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    to?: undefined;
    href?: undefined;
  };
type ButtonAsLink = BaseProps & {
  to: string;
  href?: undefined;
  /** Optional click handler (e.g. close a drawer before navigating). */
  onClick?: () => void;
};
type ButtonAsAnchor = BaseProps & {
  href: string;
  to?: undefined;
  onClick?: () => void;
};

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

// `rounded-xl` == 10px via the design-token scale (subtle enterprise corners,
// not pill). Change the token in tailwind.config.js to restyle every button.
const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold ' +
  'transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 ' +
  'focus-visible:outline-none';

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-primary-600 text-white shadow-sm hover:bg-primary-700 hover:shadow-card-hover active:scale-[0.98]',
  secondary: 'bg-ink text-white hover:bg-ink-700 active:scale-[0.98]',
  outline:
    'border border-black/10 bg-white text-ink-800 hover:border-primary-300 hover:text-primary-700 hover:shadow-card',
  ghost: 'text-ink-700 hover:bg-primary-50 hover:text-primary-700',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3 text-base',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    leftIcon,
    rightIcon,
    className,
    children,
  } = props;

  const classes = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && 'w-full',
    className,
  );

  const content = (
    <>
      {leftIcon}
      {children}
      {rightIcon}
    </>
  );

  // External link.
  if ('href' in props && props.href) {
    return (
      <a
        href={props.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={props.onClick}
        className={classes}
      >
        {content}
      </a>
    );
  }

  // Internal router link.
  if ('to' in props && props.to) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {content}
      </Link>
    );
  }

  // Native button. Strip our custom props before spreading the rest.
  const {
    variant: _v,
    size: _s,
    fullWidth: _fw,
    leftIcon: _li,
    rightIcon: _ri,
    className: _cn,
    children: _ch,
    to: _to,
    href: _href,
    ...buttonAttrs
  } = props as ButtonAsButton;

  return (
    <button className={classes} {...buttonAttrs}>
      {content}
    </button>
  );
}
