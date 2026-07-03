/**
 * PageHero
 * --------
 * Purpose:
 *   The standard top-of-page hero for inner pages (Services, About, Portfolio,
 *   Careers, Contact). Gives every secondary page a consistent, branded header
 *   so they feel like one product. (The Home page uses its own richer hero.)
 *
 * Props:
 *   - eyebrow?: small label above the title.
 *   - title: page H1.
 *   - subtitle?: supporting paragraph.
 *   - actions?: optional CTA buttons rendered under the text.
 *
 * Responsibilities:
 *   - Layout + decorative background only. Animates its content in on mount.
 *
 * Developer notes:
 *   - Renders the page's single <h1> via SectionTitle `as="h1"` (SEO/a11y).
 */
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../Container/Container';
import { SectionTitle } from '../SectionTitle/SectionTitle';
import { fadeInUp, staggerContainer } from '@/constants/motion';

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
}

export function PageHero({ eyebrow, title, subtitle, actions }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Decorative gradient blobs (aria-hidden — purely visual). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary-200/40 blur-3xl" />
        <div className="absolute right-0 top-10 h-64 w-64 rounded-full bg-accent-soft/50 blur-3xl" />
      </div>

      <Container className="py-20 sm:py-28">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center"
        >
          <motion.div variants={fadeInUp}>
            <SectionTitle
              as="h1"
              eyebrow={eyebrow}
              title={title}
              subtitle={subtitle}
            />
          </motion.div>

          {actions && (
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              {actions}
            </motion.div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
