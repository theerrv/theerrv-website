/**
 * ServicesPage
 * ------------
 * Purpose:
 *   Detailed services overview. Renders a branded hero, one alternating
 *   feature row per service, and a closing CTA. Content is data-driven from
 *   `@/data/services`.
 *
 * Route: '/services'
 *
 * Responsibilities:
 *   - Page SEO + hero.
 *   - Map SERVICE_DETAILS to alternating <ServiceFeatureRow>s.
 */
import { ArrowRight } from 'lucide-react';
import {
  Button,
  Container,
  CTASection,
  PageHero,
  Seo,
} from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { SERVICE_DETAILS } from '@/data/services';
import { ServiceFeatureRow } from './components/ServiceFeatureRow';

export function ServicesPage() {
  return (
    <>
      <Seo
        title="Services"
        description="Custom software, systems integration, live dashboards, Azure cloud hosting, and real-time monitoring — enterprise-grade engineering tailored to your business."
        path={ROUTES.SERVICES}
      />

      <PageHero
        eyebrow="Services"
        title="Architecture for the Digital Frontier"
        subtitle="Enterprise-grade software solutions that bridge complex engineering challenges with intuitive user experience."
        actions={
          <>
            <Button
              to={ROUTES.CONTACT}
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Explore Solutions
            </Button>
            <Button to={ROUTES.ABOUT} size="lg" variant="outline">
              View Our Process
            </Button>
          </>
        }
      />

      <Container className="space-y-24 py-16 sm:space-y-32 sm:py-24">
        {SERVICE_DETAILS.map((detail, index) => (
          <ServiceFeatureRow
            key={detail.id}
            detail={detail}
            reversed={index % 2 === 1}
          />
        ))}
      </Container>

      <CTASection
        title="Ready to build the future?"
        subtitle="Whether you're a startup or an enterprise platform, we engineer for scale from day one."
        primaryAction={{ label: 'Schedule a Consult', to: ROUTES.CONTACT }}
        secondaryAction={{ label: 'See Our Work', to: ROUTES.PORTFOLIO }}
      />
    </>
  );
}
