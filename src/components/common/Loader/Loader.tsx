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
 */
import { Spinner } from '@/components/ui/Spinner';

export function Loader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] w-full items-center justify-center"
    >
      <Spinner size="lg" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
