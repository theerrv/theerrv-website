/**
 * CareersPage
 * -----------
 * Purpose:
 *   Recruiting page: benefits, hiring process, open roles, and an open
 *   application CTA. Content comes from `@/data/careers`.
 *
 * Route: '/careers'
 *
 * Responsibilities:
 *   - Compose Careers sections from shared primitives + <JobCard>.
 */
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import {
  Button,
  Container,
  FeatureCard,
  PageHero,
  Reveal,
  Section,
  Seo,
} from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { SITE } from '@/constants/site';
import { fadeInUp, staggerContainer, VIEWPORT_ONCE } from '@/constants/motion';
import { BENEFITS, HIRING_PROCESS, OPEN_POSITIONS } from '@/data/careers';
import { JobCard } from './components/JobCard';

export function CareersPage() {
  return (
    <>
      <Seo
        title="Careers"
        description="Join THEERRV — a remote-first team of engineers and designers building high-precision software for the world's most ambitious enterprises. Explore open roles and benefits."
        path={ROUTES.CAREERS}
      />

      <PageHero
        eyebrow="Careers"
        title="Build the Future of Software With Us"
        subtitle="Join a team of 150+ engineers and designers crafting high-precision software for the world's most ambitious enterprises."
        actions={
          <>
            <Button
              size="lg"
              onClick={() =>
                document
                  .getElementById('openings')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              View Openings
            </Button>
            <Button to={ROUTES.ABOUT} size="lg" variant="outline">
              Our Culture
            </Button>
          </>
        }
      />

      {/* Benefits */}
      <Section
        eyebrow="Why Join"
        title="Benefits That Actually Matter"
        subtitle="We invest in the people who build the future."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit, index) => (
            <Reveal key={benefit.id} delay={index * 0.08} className="h-full">
              <FeatureCard
                icon={benefit.icon}
                title={benefit.title}
                description={benefit.description}
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Hiring process */}
      <Section
        muted
        eyebrow="How We Hire"
        title="A Fair, Respectful Process"
        subtitle="Four clear steps — no gotchas, no endless loops."
      >
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {HIRING_PROCESS.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.id} delay={index * 0.08}>
                <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary-100 bg-white text-primary-600 shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="mt-4 text-xs font-bold tracking-widest text-primary-400">
                    {step.step}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Open positions */}
      <Section
        id="openings"
        eyebrow="Open Roles"
        title="Where You Fit In"
        subtitle="We're always looking for exceptional engineers, designers, and product minds."
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mx-auto flex max-w-3xl flex-col gap-4"
        >
          {OPEN_POSITIONS.map((job) => (
            <motion.div key={job.id} variants={fadeInUp}>
              <JobCard job={job} />
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Open application */}
      <Container className="py-8 pb-24">
        <Reveal>
          <div className="flex flex-col items-center gap-6 rounded-3xl border border-primary-100 bg-primary-50/60 px-6 py-12 text-center sm:px-12">
            <h2 className="text-balance text-2xl font-bold text-ink sm:text-3xl">
              Don&apos;t see the right role?
            </h2>
            <p className="max-w-xl text-ink-500">
              We&apos;re always meeting talented people. Send us your details
              and we&apos;ll reach out when something fits.
            </p>
            <Button
              href={`mailto:${SITE.email}?subject=Open Application`}
              leftIcon={<Mail className="h-4 w-4" />}
            >
              Send an Open Application
            </Button>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
