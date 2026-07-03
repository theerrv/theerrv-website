/**
 * SectionTitle
 * ------------
 * Purpose:
 *   Consistent heading block for page sections: an optional eyebrow label, a
 *   headline, and an optional supporting paragraph. Used at the top of nearly
 *   every section so typography and spacing match everywhere.
 *
 * Props:
 *   - eyebrow?: small uppercase label above the title.
 *   - title: the main heading text.
 *   - subtitle?: supporting paragraph below the title.
 *   - align?: 'left' | 'center' (default 'center').
 *   - as?: heading level to render (default 'h2') — pass 'h1' for page heroes
 *     to keep the document outline correct (a11y/SEO).
 *   - className?: extra classes on the wrapper.
 *
 * Responsibilities:
 *   - Layout + typography only. Animation is handled by parents (Reveal).
 */
import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface SectionTitleProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'left' | 'center';
  as?: ElementType;
  className?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  as: Heading = 'h2',
  className,
}: SectionTitleProps) {
  const isCenter = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        isCenter ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}

      <Heading
        className={cn(
          'text-balance font-bold tracking-tight text-ink',
          Heading === 'h1'
            ? 'text-4xl sm:text-5xl lg:text-6xl'
            : 'text-3xl sm:text-4xl',
        )}
      >
        {title}
      </Heading>

      {subtitle && (
        <p
          className={cn(
            'text-pretty text-base leading-relaxed text-ink-500 sm:text-lg',
            isCenter && 'max-w-2xl',
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
