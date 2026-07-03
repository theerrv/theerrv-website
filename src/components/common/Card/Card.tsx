/**
 * Card
 * ----
 * Purpose:
 *   Generic surface container with the app's rounded corners, border, and
 *   shadow. Used as the base for feature cards, service cards, portfolio
 *   cards, etc. — so every "card" in the UI shares one look.
 *
 * Props:
 *   - hoverable?: adds lift + shadow on hover (default false).
 *   - as?: element to render (default 'div').
 *   - className?: extra classes.
 *   - children: card content.
 *
 * Responsibilities:
 *   - Provide the surface chrome only. Padding/content are the caller's job,
 *     so the same Card works for dense and spacious layouts.
 */
import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface CardProps {
  hoverable?: boolean;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export function Card({
  hoverable = false,
  as: Tag = 'div',
  className,
  children,
}: CardProps) {
  return (
    <Tag
      className={cn(
        'rounded-2xl border border-black/5 bg-white shadow-card',
        hoverable &&
          'transition-all duration-300 hover:-translate-y-1 hover:border-primary-100 hover:shadow-card-hover',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
