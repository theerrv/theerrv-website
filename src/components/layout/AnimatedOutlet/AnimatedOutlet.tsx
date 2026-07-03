/**
 * AnimatedOutlet
 * --------------
 * Purpose:
 *   Renders the matched child route (the router <Outlet>) with an ENTER
 *   transition on every navigation, WITHOUT re-mounting the surrounding
 *   Navbar/Footer. This is the piece that makes route changes animate instead
 *   of hard-cutting.
 *
 * How it works:
 *   - `useOutlet()` gives us the element for the current route.
 *   - Keying <PageTransition> by `location.pathname` makes React remount it on
 *     navigation, which replays the enter animation for the new page.
 *   - <Suspense> shows the <Loader> while a lazily-loaded page chunk downloads.
 *
 * Props: none.
 *
 * Developer notes:
 *   - We intentionally DON'T gate the incoming page behind the outgoing page's
 *     exit animation (no AnimatePresence `mode="wait"`). Content swaps
 *     immediately and the new page animates in — so navigation can never be
 *     blocked by a stalled/interrupted exit transition. This keeps routing
 *     robust while preserving the transition feel.
 */
import { Suspense } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { Loader, PageTransition } from '@/components/common';

export function AnimatedOutlet() {
  const location = useLocation();
  const outlet = useOutlet();

  return (
    <PageTransition key={location.pathname}>
      <Suspense fallback={<Loader />}>{outlet}</Suspense>
    </PageTransition>
  );
}
