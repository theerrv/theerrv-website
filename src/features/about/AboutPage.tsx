/**
 * AboutPage
 * ---------
 * Purpose:
 *   Company story page: mission/vision, values, highlights, journey timeline,
 *   trust factors, a "join us" future-team callout, and a closing CTA. Content
 *   comes from `@/data/about`.
 *
 * Route: '/about'
 *
 * Responsibilities:
 *   - Compose About sections using shared primitives (Section, FeatureCard).
 */
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  Button,
  Card,
  Container,
  CTASection,
  FeatureCard,
  PageHero,
  Reveal,
  Section,
  Seo,
} from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { fadeInUp, staggerContainer, VIEWPORT_ONCE } from '@/constants/motion';
import {
  MISSION,
  VISION,
  VALUES,
  HIGHLIGHTS,
  TIMELINE,
  TRUST_FACTORS,
} from '@/data/about';
import { Timeline } from './components/Timeline';

export function AboutPage() {
  return (
    <>
      <Seo
        title="About"
        description="THEERRV is architecting the future through precision engineering — our mission, vision, values, and the journey behind mission-critical software delivery."
        path={ROUTES.ABOUT}
      />

      <PageHero
        eyebrow="About THEERRV"
        title="Architecting the Future Through Precision Engineering"
        subtitle="We bridge the gap between technical complexity and human intuition — building software that enterprises trust with their most critical operations."
      />

      {/* Mission & Vision */}
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {[MISSION, VISION].map((item, index) => (
            <Reveal key={item.eyebrow} delay={index * 0.1} className="h-full">
              <Card className="h-full border-primary-100/60 bg-gradient-to-br from-white to-surface-muted">
                <div className="p-8">
                  <span className="eyebrow">{item.eyebrow}</span>
                  <p className="mt-4 text-lg font-medium leading-relaxed text-ink-800">
                    {item.text}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Core values */}
      <Section
        muted
        eyebrow="Foundations of Excellence"
        title="The Values That Guide Us"
        subtitle="Principles we hold ourselves to on every line of code and every client relationship."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value, index) => (
            <Reveal key={value.id} delay={index * 0.08} className="h-full">
              <FeatureCard
                icon={value.icon}
                title={value.title}
                description={value.description}
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Highlights strip */}
      <Section>
        <motion.dl
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-2 gap-8 lg:grid-cols-4"
        >
          {HIGHLIGHTS.map((item) => (
            <motion.div
              key={item.id}
              variants={fadeInUp}
              className="text-center"
            >
              <dd className="text-4xl font-bold text-primary-600 sm:text-5xl">
                {item.value}
              </dd>
              <dt className="mt-2 text-sm text-ink-500">{item.label}</dt>
            </motion.div>
          ))}
        </motion.dl>
      </Section>

      {/* Journey timeline */}
      <Section
        muted
        eyebrow="Our Journey"
        title="The THEERRV Story"
        subtitle="From a small studio of senior architects to a global engineering partner."
      >
        <Timeline items={TIMELINE} />
      </Section>

      {/* Trust factors */}
      <Section
        eyebrow="Why Enterprises Trust Us"
        title="Built on Trust and Rigor"
        subtitle="Security, performance, and reliability engineered in from the very first commit."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_FACTORS.map((factor, index) => (
            <Reveal key={factor.id} delay={index * 0.08} className="h-full">
              <FeatureCard
                icon={factor.icon}
                title={factor.title}
                description={factor.description}
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Future team callout */}
      <Container className="py-8">
        <Reveal>
          <div className="flex flex-col items-center gap-6 rounded-3xl border border-primary-100 bg-primary-50/60 px-6 py-12 text-center sm:px-12">
            <h2 className="text-balance text-2xl font-bold text-ink sm:text-3xl">
              We&apos;re building the team behind the future
            </h2>
            <p className="max-w-xl text-ink-500">
              We&apos;re growing our team of engineers and designers who care
              about craftsmanship. If that sounds like you, we&apos;d love to
              talk.
            </p>
            <Button
              to={ROUTES.CAREERS}
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              View Open Roles
            </Button>
          </div>
        </Reveal>
      </Container>

      <CTASection
        title="Let's engineer what's next"
        subtitle="Partner with a team that treats your success as the measure of ours."
        primaryAction={{ label: 'Start a Conversation', to: ROUTES.CONTACT }}
        secondaryAction={{ label: 'Explore Services', to: ROUTES.SERVICES }}
      />
    </>
  );
}
