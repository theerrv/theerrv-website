/**
 * CTASection
 * ----------
 * Purpose:
 *   Reusable "ready to build?" call-to-action band placed near the bottom of
 *   most pages. Centralised so the closing CTA looks identical everywhere and
 *   copy can be tuned per page via props.
 *
 * Props:
 *   - title: headline.
 *   - subtitle?: supporting line.
 *   - primaryAction: { label, to } — main button (internal route).
 *   - secondaryAction?: { label, to } — optional outline button.
 *
 * Responsibilities:
 *   - Present a high-contrast, dark-surface CTA with a scroll-reveal.
 *   - Render a "lamp" glow at the top of the panel: two conic-gradient cones,
 *     a bright core, and a hairline that widen into view on scroll. Adapted to
 *     the brand tokens (primary/ink). Motion honours reduced-motion globally
 *     via <MotionConfig reducedMotion="user"> in app/providers.
 */
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../Button/Button';
import { Container } from '../Container/Container';
import { Reveal } from '../Reveal/Reveal';

/** Shared transition for the lamp elements — a slow, eased widen. */
const lampTransition = { ease: 'easeInOut', delay: 0.3, duration: 0.8 } as const;
const lampViewport = { once: true } as const;

interface CTAAction {
  label: string;
  to: string;
}

interface CTASectionProps {
  title: string;
  subtitle?: string;
  primaryAction: CTAAction;
  secondaryAction?: CTAAction;
}

export function CTASection({
  title,
  subtitle,
  primaryAction,
  secondaryAction,
}: CTASectionProps) {
  return (
    <Container className="py-16 sm:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-20 text-center sm:px-16">
          {/* Lamp glow (decorative) — emanates from the top-centre of the panel. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-0 flex h-48 items-start justify-center overflow-hidden"
          >
            {/* Soft blur cap over the top edge. */}
            <div className="absolute top-0 z-30 h-24 w-full bg-transparent opacity-10 backdrop-blur-md" />

            {/* Bright core glow. */}
            <div className="absolute inset-auto z-20 h-24 w-[24rem] -translate-y-1/2 rounded-full bg-primary-500/50 opacity-80 blur-3xl" />

            {/* Lamp core that widens on reveal. */}
            <motion.div
              initial={{ width: '8rem' }}
              whileInView={{ width: '16rem' }}
              viewport={lampViewport}
              transition={lampTransition}
              className="absolute top-0 z-30 h-24 -translate-y-[15%] rounded-full bg-primary-500/50 blur-2xl"
            />

            {/* Hairline of light along the top. */}
            <motion.div
              initial={{ width: '10rem' }}
              whileInView={{ width: '22rem' }}
              viewport={lampViewport}
              transition={lampTransition}
              className="absolute inset-auto z-40 h-0.5 bg-primary-400/70"
            />

            {/* Left conic cone. */}
            <motion.div
              initial={{ opacity: 0.5, width: '10rem' }}
              whileInView={{ opacity: 1, width: '22rem' }}
              viewport={lampViewport}
              transition={lampTransition}
              style={{
                backgroundImage:
                  'conic-gradient(var(--conic-position), var(--tw-gradient-stops))',
              }}
              className="absolute inset-auto right-1/2 h-48 w-[22rem] overflow-visible from-primary-500/60 via-transparent to-transparent [--conic-position:from_70deg_at_center_top]"
            >
              <div className="absolute bottom-0 left-0 z-20 h-32 w-full bg-ink [mask-image:linear-gradient(to_top,white,transparent)]" />
              <div className="absolute bottom-0 left-0 z-20 h-full w-32 bg-ink [mask-image:linear-gradient(to_right,white,transparent)]" />
            </motion.div>

            {/* Right conic cone. */}
            <motion.div
              initial={{ opacity: 0.5, width: '10rem' }}
              whileInView={{ opacity: 1, width: '22rem' }}
              viewport={lampViewport}
              transition={lampTransition}
              style={{
                backgroundImage:
                  'conic-gradient(var(--conic-position), var(--tw-gradient-stops))',
              }}
              className="absolute inset-auto left-1/2 h-48 w-[22rem] from-transparent via-transparent to-primary-500/60 [--conic-position:from_290deg_at_center_top]"
            >
              <div className="absolute bottom-0 right-0 z-20 h-full w-32 bg-ink [mask-image:linear-gradient(to_left,white,transparent)]" />
              <div className="absolute bottom-0 right-0 z-20 h-32 w-full bg-ink [mask-image:linear-gradient(to_top,white,transparent)]" />
            </motion.div>
          </div>

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="text-balance text-3xl font-bold text-white sm:text-4xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-4 text-pretty text-lg text-white/70">
                {subtitle}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button
                to={primaryAction.to}
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                {primaryAction.label}
              </Button>
              {secondaryAction && (
                <Button
                  to={secondaryAction.to}
                  size="lg"
                  variant="outline"
                  className="border-white/20 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white"
                >
                  {secondaryAction.label}
                </Button>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
  );
}
