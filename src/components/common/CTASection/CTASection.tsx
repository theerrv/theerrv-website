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
 */
import { ArrowRight } from 'lucide-react';
import { Button } from '../Button/Button';
import { Container } from '../Container/Container';
import { Reveal } from '../Reveal/Reveal';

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
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-16 text-center sm:px-16">
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary-600/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-primary-500/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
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
