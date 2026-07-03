/**
 * TechStackSection (Home)
 * -----------------------
 * Purpose:
 *   Show the technology stack grouped by layer (Frontend / Backend / Cloud).
 *
 * Responsibilities:
 *   - Render TECH_STACK groups, each with a chip list.
 */
import { Card, Reveal, Section } from '@/components/common';
import { TECH_STACK } from '@/data/home';

export function TechStackSection() {
  return (
    <Section
      muted
      eyebrow="Our Toolkit"
      title="A Modern, Battle-Tested Stack"
      subtitle="We choose technologies for longevity and performance — not hype."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {TECH_STACK.map((group, index) => (
          <Reveal key={group.id} delay={index * 0.08} className="h-full">
            <Card className="h-full">
              <div className="p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-600">
                  {group.label}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-black/5 bg-surface px-3 py-1.5 text-sm font-medium text-ink-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
