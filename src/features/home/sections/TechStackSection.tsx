/**
 * TechStackSection (Home)
 * -----------------------
 * Purpose:
 *   Present the technology toolkit as a clean, logo-forward marquee rather than
 *   text chips in cards. Two rows scroll in opposite directions for an infinite,
 *   living strip of brand icons.
 *
 * Accessibility & motion:
 *   - The strip is duplicated to loop seamlessly; the second copy is
 *     `aria-hidden` so screen readers read each tech only once.
 *   - Honours `prefers-reduced-motion`: the animation stops and the row becomes
 *     a normal horizontally-scrollable strip (no autoplay, no duplicate).
 *   - Hovering a row pauses its animation so users can read/aim.
 */
import { Section } from '@/components/common';
import { TECH_STACK, type TechItem } from '@/data/home';
import { cn } from '@/utils/cn';

// Split the ordered stack into two balanced rows (frontend-ish / backend-ish).
const MIDPOINT = Math.ceil(TECH_STACK.length / 2);
const ROW_ONE = TECH_STACK.slice(0, MIDPOINT);
const ROW_TWO = TECH_STACK.slice(MIDPOINT);

/** A single logo + label. No card — just the mark and its name. */
function TechPill({ item }: { item: TechItem }) {
  const Icon = item.icon;
  return (
    <div className="flex shrink-0 items-center gap-3 px-1">
      <Icon
        aria-hidden
        className="h-8 w-8 md:h-9 md:w-9"
        style={{ color: item.color }}
      />
      <span className="whitespace-nowrap text-base font-semibold text-ink-700 md:text-lg">
        {item.name}
      </span>
    </div>
  );
}

interface TechRowProps {
  items: readonly TechItem[];
  direction: 'left' | 'right';
}

function TechRow({ items, direction }: TechRowProps) {
  const animation =
    direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right';

  // One half of the loop. The `aria-hidden` copy is hidden under reduced motion
  // so the visible, scrollable strip shows each tech exactly once.
  const half = (duplicate: boolean) => (
    <div
      aria-hidden={duplicate || undefined}
      className={cn(
        'flex shrink-0 items-center gap-10 pr-10',
        duplicate && 'motion-reduce:hidden',
      )}
    >
      {items.map((item) => (
        <TechPill key={item.name} item={item} />
      ))}
    </div>
  );

  return (
    <div className="group relative overflow-hidden py-3 motion-reduce:overflow-x-auto">
      <div
        className={cn(
          'flex w-max',
          animation,
          'group-hover:[animation-play-state:paused] motion-reduce:animate-none',
        )}
      >
        {half(false)}
        {half(true)}
      </div>

      {/* Fade the edges into the section background for a soft, endless look. */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-surface-muted to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-surface-muted to-transparent sm:w-24" />
    </div>
  );
}

export function TechStackSection() {
  return (
    <Section
      muted
      eyebrow="Our Toolkit"
      title="A Modern, Battle-Tested Stack"
      subtitle="We choose technologies for longevity and performance — not hype."
    >
      <div className="flex flex-col gap-4">
        <TechRow items={ROW_ONE} direction="left" />
        <TechRow items={ROW_TWO} direction="right" />
      </div>
    </Section>
  );
}
