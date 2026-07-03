/**
 * Section
 * -------
 * Purpose:
 *   Standard page section: consistent vertical rhythm, an optional centered
 *   <SectionTitle> header (revealed on scroll), and a content slot. Used by
 *   nearly every section across the site so spacing/typography never drift.
 *
 * Props:
 *   - id?: anchor id (for in-page jump links).
 *   - eyebrow / title / subtitle?: forwarded to <SectionTitle> when `title` is
 *     provided; omit `title` to render a header-less section.
 *   - muted?: use the subtle alternate background (for zebra-striped sections).
 *   - className?: extra classes on the <section>.
 *   - children: section body.
 *
 * Responsibilities:
 *   - Layout + optional header only; content is the caller's responsibility.
 */
import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { Container } from '../Container/Container';
import { SectionTitle } from '../SectionTitle/SectionTitle';
import { Reveal } from '../Reveal/Reveal';

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  muted?: boolean;
  className?: string;
  children: ReactNode;
}

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  muted = false,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'scroll-mt-20 py-16 sm:py-24',
        muted && 'bg-surface-muted',
        className,
      )}
    >
      <Container>
        {title && (
          <Reveal className="mx-auto mb-14 max-w-2xl">
            <SectionTitle eyebrow={eyebrow} title={title} subtitle={subtitle} />
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  );
}
