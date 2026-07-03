/**
 * IndustriesSection (Home)
 * ------------------------
 * Purpose:
 *   Highlight the industries THEERRV serves.
 *
 * Responsibilities:
 *   - Map INDUSTRIES onto the shared <FeatureCard>.
 */
import { FeatureCard, Reveal, Section } from '@/components/common';
import { INDUSTRIES } from '@/data/home';

export function IndustriesSection() {
  return (
    <Section
      eyebrow="Industries"
      title="Domain Expertise That Compounds"
      subtitle="Deep experience across regulated and high-scale industries."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.06} className="h-full">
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
