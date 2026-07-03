/**
 * Spinner
 * -------
 * Purpose:
 *   Lightweight animated loading indicator. Used by <Loader> for route
 *   suspense and available for inline use (e.g. a submitting form button).
 *
 * Props:
 *   - size?: 'sm' | 'md' | 'lg' (default 'md').
 *   - className?: extra classes (e.g. a color override).
 *
 * Responsibilities:
 *   - Render a CSS spin animation. Decorative, so marked aria-hidden — the
 *     surrounding status region provides the accessible text.
 */
import { cn } from '@/utils/cn';

type SpinnerSize = 'sm' | 'md' | 'lg';

interface SpinnerProps {
  size?: SpinnerSize;
  className?: string;
}

const sizeStyles: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4 border-2',
  md: 'h-6 w-6 border-2',
  lg: 'h-10 w-10 border-[3px]',
};

export function Spinner({ size = 'md', className }: SpinnerProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-block animate-spin rounded-full border-primary-200 border-t-primary-600',
        sizeStyles[size],
        className,
      )}
    />
  );
}
