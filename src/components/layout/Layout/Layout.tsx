/**
 * Layout
 * ------
 * Purpose:
 *   The ONE shared page shell. Every route renders inside it, so the Navbar
 *   and Footer are declared exactly once (DRY) and never re-mount on
 *   navigation — only the <Outlet> content swaps.
 *
 * Props: none — it's a routed layout element; child pages arrive via <Outlet>.
 *
 * Responsibilities:
 *   - Provide the sticky Navbar, the main content region, and the Footer.
 *   - Guarantee a full-height column so the footer sits at the bottom even on
 *     short pages (min-h-screen + flex-1 main).
 *   - Offer a "skip to content" link for keyboard/screen-reader users (a11y).
 *
 * Developer notes:
 *   - Page-level enter/exit animation is handled by <AnimatePresence> in the
 *     router, NOT here, so this component stays purely structural.
 *   - On mount we prefetch the other route chunks once the browser is idle, so
 *     the first navigation to a page doesn't flash the Suspense loader (which
 *     previously caused a one-time footer layout shift).
 */
import { useEffect } from 'react';
import { Navbar } from '../Navbar/Navbar';
import { Footer } from '../Footer/Footer';
import { AnimatedOutlet } from '../AnimatedOutlet/AnimatedOutlet';
import { WhatsAppButton } from '../WhatsAppButton/WhatsAppButton';
import { prefetchRoutes } from '@/app/lazyPages';
import { useFeatureFlags } from '@/config/featureFlagsContext';

export function Layout() {
  const flags = useFeatureFlags();

  useEffect(() => {
    // Warm route chunks during idle time. Fall back to a short timeout on
    // browsers without requestIdleCallback (e.g. Safari). Only prefetch pages
    // that are actually reachable given the current feature flags.
    const prefetch = () =>
      prefetchRoutes({ portfolio: flags.portfolio, careers: flags.careers });
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(prefetch);
      return () => win.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(prefetch, 1500);
    return () => window.clearTimeout(id);
  }, [flags.portfolio, flags.careers]);

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      {/* Keyboard users can jump straight to page content. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <AnimatedOutlet />
      </main>

      <Footer />

      {/* Persistent floating contact action (all pages). */}
      <WhatsAppButton />
    </div>
  );
}
