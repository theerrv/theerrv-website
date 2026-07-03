/**
 * AdvantagesSection (Home)
 * ------------------------
 * Purpose:
 *   "The THEERRV Advantage" — four pillars that differentiate the company.
 *
 * Responsibilities:
 *   - Map ADVANTAGES onto the shared <FeatureCard> in a staggered grid.
 */
import { FeatureCard, Reveal, Section } from '@/components/common';
import { ADVANTAGES } from '@/data/home';

export function AdvantagesSection() {
  return (
    <Section
      eyebrow="Why THEERRV"
      title="The THEERRV Advantage"
      subtitle="Engineering decisions grounded in your business outcomes — not just technical novelty."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ADVANTAGES.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.08} className="h-full">
            <FeatureCard
              icon={item.icon}
              title={item.title}
              description={item.description}
              className="h-full"
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
