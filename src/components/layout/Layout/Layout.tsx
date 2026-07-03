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
 */
import { Navbar } from '../Navbar/Navbar';
import { Footer } from '../Footer/Footer';
import { AnimatedOutlet } from '../AnimatedOutlet/AnimatedOutlet';
import { WhatsAppButton } from '../WhatsAppButton/WhatsAppButton';

export function Layout() {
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
