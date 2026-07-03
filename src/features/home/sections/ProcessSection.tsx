/**
 * ProcessSection (Home)
 * ---------------------
 * Purpose:
 *   "How We Build" — the five-step delivery process, presented as a connected
 *   sequence of numbered steps.
 *
 * Responsibilities:
 *   - Render PROCESS steps with a connecting line on large screens.
 */
import { Reveal, Section } from '@/components/common';
import { PROCESS } from '@/data/home';

export function ProcessSection() {
  return (
    <Section
      eyebrow="How We Build"
      title="A Process Built on Clarity"
      subtitle="Every engagement follows a disciplined path from idea to production."
    >
      <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
        {/* Connecting line (desktop only, decorative) */}
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-primary-200 to-transparent lg:block"
        />

        {PROCESS.map((step, index) => {
          const Icon = step.icon;
          return (
            <Reveal key={step.id} delay={index * 0.08} className="relative">
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary-100 bg-white text-primary-600 shadow-sm">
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
  );
}
