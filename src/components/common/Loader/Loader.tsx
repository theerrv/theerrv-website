/**
 * Loader
 * ------
 * Purpose:
 *   Full-viewport loading state shown as the Suspense fallback while a lazily
 *   loaded route chunk downloads. Keeps the screen branded (not blank) during
 *   navigation.
 *
 * Props: none (intentionally simple).
 *
 * Responsibilities:
 *   - Centre a spinner in the available space and announce loading to screen
 *     readers via role="status".
 *
 * Developer notes:
 *   - Height reserves the full viewport so, on a cold navigation where this
 *     fallback briefly shows, the footer stays below the fold instead of
 *     jumping up into the short loader and back down when content arrives.
 */
import { Spinner } from '@/components/ui/Spinner';

export function Loader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen w-full items-center justify-center"
    >
      <Spinner size="lg" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
