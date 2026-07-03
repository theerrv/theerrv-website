/**
 * Badge
 * -----
 * Purpose:
 *   Small pill label for tags, statuses, and "eyebrow" markers (e.g. tech
 *   chips on portfolio cards, project status).
 *
 * Props:
 *   - variant: color scheme ('primary' | 'neutral' | 'success' | 'accent').
 *   - children: label content.
 *   - className?: extra classes.
 *
 * Responsibilities:
 *   - Purely presentational; no logic.
 */
import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type BadgeVariant = 'primary' | 'neutral' | 'success' | 'accent';

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: 'bg-primary-50 text-primary-700 ring-primary-100',
  neutral: 'bg-slate-100 text-ink-700 ring-slate-200',
  success: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  accent: 'bg-accent-soft text-accent ring-accent-soft',
};

export function Badge({
  variant = 'neutral',
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={cn(
        // rounded-md (6px): refined pill → subtle chip, matching the app's
        // enterprise corner language.
        'inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
