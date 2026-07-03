/**
 * HomePage
 * --------
 * Purpose:
 *   The landing page. Composes the hero and marketing sections in order. All
 *   content comes from `@/data/home`; this file only orchestrates section
 *   order and adds page-level SEO + the closing CTA.
 *
 * Route: '/'  (see ROUTES.HOME)
 *
 * Responsibilities:
 *   - Set page metadata (<Seo>).
 *   - Render sections top-to-bottom; each section owns its own layout/data.
 *
 * Developer notes:
 *   - To reorder or A/B sections, rearrange the JSX here — nothing else changes.
 */
import { CTASection, Seo } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import {
  HeroSection,
  StatsSection,
  AdvantagesSection,
  ServicesPreviewSection,
  ProcessSection,
  TechStackSection,
  IndustriesSection,
} from './sections';

export function HomePage() {
  return (
    <>
      <Seo
        title="DoMe for your vision"
        description="THEERRV engineers scalable, secure digital solutions — custom software, cloud, AI automation and enterprise integration that translate technical excellence into business growth."
        path={ROUTES.HOME}
      />

      <HeroSection />
      <StatsSection />
      <AdvantagesSection />
      <ServicesPreviewSection />
      <ProcessSection />
      <TechStackSection />
      <IndustriesSection />

      <CTASection
        title="Ready to build something exceptional?"
        subtitle="Let's turn your toughest engineering challenges into a competitive advantage."
        primaryAction={{ label: 'Book a Consultation', to: ROUTES.CONTACT }}
        secondaryAction={{ label: 'View Our Work', to: ROUTES.PORTFOLIO }}
      />
    </>
  );
}
