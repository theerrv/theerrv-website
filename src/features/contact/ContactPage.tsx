/**
 * ContactPage
 * -----------
 * Purpose:
 *   Lead-generation page: a hero, the contact form (RHF + Zod), and a contact
 *   info sidebar with a map placeholder.
 *
 * Route: '/contact'
 *
 * Responsibilities:
 *   - Page SEO + hero.
 *   - Two-column layout: <ContactForm> + <ContactInfo>.
 */
import { PageHero, Container, Reveal, Seo } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { ContactForm } from './components/ContactForm';
import { ContactInfo } from './components/ContactInfo';

export function ContactPage() {
  return (
    <>
      <Seo
        title="Contact"
        description="Ready to build? Tell us about your project and our engineering team will respond within one business day. Expert solutions for high-compliance environments."
        path={ROUTES.CONTACT}
      />

      <PageHero
        eyebrow="Contact"
        title="Ready to Build"
        subtitle="Let's discuss your next project. Expert engineering solutions tailored to high-compliance, mission-critical environments."
      />

      <Container className="pb-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <Reveal>
            <ContactForm />
          </Reveal>
          <Reveal delay={0.1}>
            <ContactInfo />
          </Reveal>
        </div>
      </Container>
    </>
  );
}
