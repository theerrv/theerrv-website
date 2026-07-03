/**
 * Container
 * ---------
 * Purpose:
 *   Horizontal layout wrapper that centres content and applies the app's
 *   max-width + responsive side padding. Every section uses it so page gutters
 *   are identical everywhere.
 *
 * Props:
 *   - as?: which element/tag to render (default 'div'). Use 'section' for
 *     page sections so the markup stays semantic.
 *   - className?: extra classes merged on top of the defaults.
 *   - children: content.
 *
 * Responsibilities:
 *   - Own the app's max content width (max-w-7xl) and side padding.
 *   - Nothing else — no colors, no vertical spacing (that's the caller's job).
 */
import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface ContainerProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export function Container({
  as: Tag = 'div',
  className,
  children,
}: ContainerProps) {
  return (
    <Tag
      className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', className)}
    >
      {children}
    </Tag>
  );
}
