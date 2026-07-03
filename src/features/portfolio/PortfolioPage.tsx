/**
 * PortfolioPage
 * -------------
 * Purpose:
 *   Showcases work as a responsive grid of project cards. All projects come
 *   from `@/data/portfolio` (placeholder data, CMS/API-ready).
 *
 * Route: '/portfolio'
 *
 * Responsibilities:
 *   - Page SEO + hero.
 *   - Render PROJECTS via <ProjectCard> with a staggered reveal.
 *   - Note to editors that the cards are placeholders.
 */
import {
  Container,
  CTASection,
  PageHero,
  Reveal,
  Seo,
} from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { PROJECTS } from '@/data/portfolio';
import { ProjectCard } from './components/ProjectCard';

export function PortfolioPage() {
  return (
    <>
      <Seo
        title="Portfolio"
        description="A selection of engineering engagements across fintech, healthcare, logistics, SaaS, e-commerce, and manufacturing — placeholder case studies ready to be filled with real outcomes."
        path={ROUTES.PORTFOLIO}
      />

      <PageHero
        eyebrow="Portfolio"
        title="Selected Work"
        subtitle="A snapshot of the kinds of systems we build. These are structured placeholders — real case studies drop straight into this same layout."
      />

      <Container className="pb-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <Reveal
              key={project.id}
              delay={(index % 3) * 0.08}
              className="h-full"
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>

      <CTASection
        title="Your project could be next"
        subtitle="Tell us what you're building and we'll show you how we'd approach it."
        primaryAction={{ label: 'Start a Project', to: ROUTES.CONTACT }}
        secondaryAction={{ label: 'Explore Services', to: ROUTES.SERVICES }}
      />
    </>
  );
}
