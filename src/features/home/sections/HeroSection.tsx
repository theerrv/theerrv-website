/**
 * HeroSection (Home)
 * ------------------
 * Purpose:
 *   The landing hero — the first thing visitors see. Bespoke to Home (inner
 *   pages use the shared <PageHero>). Presents the primary message and the two
 *   main calls-to-action.
 *
 * Responsibilities:
 *   - Render the H1, subtitle, and CTAs with a staggered entrance animation.
 *   - Provide the decorative background (aria-hidden).
 */
import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import { Button, Container } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { fadeInUp, staggerContainer } from '@/constants/motion';
import { HERO } from '@/data/home';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-0 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-primary-200/40 blur-3xl" />
        <div className="absolute right-10 top-40 h-72 w-72 rounded-full bg-accent-soft/40 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(theme(colors.primary.100)_1px,transparent_1px)] [background-size:32px_32px] opacity-40" />
      </div>

      <Container className="py-24 sm:py-32 lg:py-40">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-flex items-center gap-2 rounded-lg border border-primary-100 bg-white/70 px-4 py-1.5 text-xs font-medium text-primary-700 shadow-sm backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
            {HERO.eyebrow}
          </motion.span>

          <motion.h1
            variants={fadeInUp}
            className="mt-6 text-balance text-4xl font-bold tracking-tight text-ink sm:text-6xl lg:text-7xl"
          >
            Engineering Software That{' '}
            <span className="text-gradient">Moves Businesses Forward</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-500"
          >
            {HERO.subtitle}
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Button
              to={ROUTES.CONTACT}
              size="lg"
              leftIcon={<CalendarCheck className="h-4 w-4" />}
            >
              {HERO.primaryCta.label}
            </Button>
            <Button
              to={ROUTES.SERVICES}
              size="lg"
              variant="outline"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              {HERO.secondaryCta.label}
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
