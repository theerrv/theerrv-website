/**
 * FeatureCard
 * -----------
 * Purpose:
 *   Icon + title + description card. The workhorse for every "grid of
 *   features" on the site (Home advantages & industries, About values,
 *   Careers benefits) — one component keeps them all visually identical.
 *
 * Props:
 *   - icon: a Lucide/SVG icon component.
 *   - title: heading.
 *   - description: body copy.
 *   - className?: extra classes on the Card.
 *
 * Responsibilities:
 *   - Presentational only. Wrap with <Reveal> at the call site for animation.
 *
 * Developer notes:
 *   - Wrapped in React.memo: it renders in static lists, so memoizing avoids
 *     re-rendering every card when an unrelated parent state changes.
 */
import { memo } from 'react';
import type { IconComponent } from '@/types';
import { Card } from '../Card/Card';

interface FeatureCardProps {
  icon: IconComponent;
  title: string;
  description: string;
  className?: string;
}

export const FeatureCard = memo(function FeatureCard({
  icon: Icon,
  title,
  description,
  className,
}: FeatureCardProps) {
  return (
    <Card hoverable className={className}>
      <div className="flex h-full flex-col p-6">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          {description}
        </p>
      </div>
    </Card>
  );
});
