/**
 * ServicesPreviewSection (Home)
 * -----------------------------
 * Purpose:
 *   Compact preview of the eight core services with a link through to the full
 *   Services page.
 *
 * Responsibilities:
 *   - Render a service card grid (title, value tag, description).
 *   - CTA to /services.
 *
 * Developer notes:
 *   - Uses a local compact card (value-tag layout) rather than <FeatureCard>,
 *     because these cards carry an extra "value" badge.
 */
import { ArrowRight } from 'lucide-react';
import { Badge, Button, Card, Reveal, Section } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { SERVICES } from '@/data/home';

export function ServicesPreviewSection() {
  return (
    <Section
      muted
      eyebrow="What We Do"
      title="Core Engineering Services"
      subtitle="A full-spectrum engineering partner, from first prototype to production scale."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service, index) => {
          const Icon = service.icon;
          return (
            <Reveal key={service.id} delay={index * 0.05} className="h-full">
              <Card hoverable className="h-full">
                <div className="flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <Badge variant="primary">{service.valueTag}</Badge>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">
                    {service.description}
                  </p>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-12 flex justify-center">
        <Button
          to={ROUTES.SERVICES}
          variant="secondary"
          rightIcon={<ArrowRight className="h-4 w-4" />}
        >
          Explore all services
        </Button>
      </div>
    </Section>
  );
}
