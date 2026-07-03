/**
 * StatsSection (Home)
 * -------------------
 * Purpose:
 *   Headline metrics strip beneath the hero to establish credibility.
 *
 * Responsibilities:
 *   - Render the STATS data in a responsive grid with a scroll reveal.
 */
import { Container, Reveal } from '@/components/common';
import { STATS } from '@/data/home';

export function StatsSection() {
  return (
    <Container className="pb-8">
      <Reveal>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-black/5 bg-black/5 shadow-card lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col items-center gap-1 bg-white px-6 py-8 text-center"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-3xl font-bold text-primary-600 sm:text-4xl">
                {stat.value}
              </dd>
              <p className="text-sm text-ink-500">{stat.label}</p>
            </div>
          ))}
        </dl>
      </Reveal>
    </Container>
  );
}
