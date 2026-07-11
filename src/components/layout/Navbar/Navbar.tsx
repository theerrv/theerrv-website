/**
 * Navbar
 * ------
 * Purpose:
 *   The single, app-wide top navigation. Renders once (in Layout) and appears
 *   on every page. Desktop shows inline links + a CTA; mobile shows a
 *   hamburger that opens the <MobileDrawer>.
 *
 * Props: none — it derives everything from constants (NAV_ITEMS) and router
 * state (active link).
 *
 * Responsibilities:
 *   - Render the brand, primary links, and CTA.
 *   - Highlight the active route automatically (via <NavLink>).
 *   - Become a translucent, blurred, bordered bar once the user scrolls.
 *   - Own the open/closed state of the mobile drawer.
 *
 * Developer notes:
 *   - Active styling is centralised in `linkClasses` so desktop links share
 *     one rule.
 *   - The drawer auto-closes when the viewport reaches desktop width
 *     (useMediaQuery) to avoid a "stuck open" drawer after rotate/resize.
 */
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Button } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { useMediaQuery, useVisibleNavItems } from '@/hooks';
import { cn } from '@/utils/cn';
import { Logo } from '../Logo/Logo';
import { MobileDrawer } from '../MobileDrawer/MobileDrawer';

/** Pixel scroll distance after which the bar switches to its "scrolled" look. */
const SCROLL_THRESHOLD = 8;

export function Navbar() {
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [isScrolled, setScrolled] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const navItems = useVisibleNavItems();

  // Toggle the "scrolled" chrome based on window scroll position.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll(); // initialise on mount (e.g. deep-linked mid-page)
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the drawer once we hit desktop width.
  useEffect(() => {
    if (isDesktop) setDrawerOpen(false);
  }, [isDesktop]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'border-b border-black/5 bg-surface/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Logo />

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                // `end` on Home so "/" isn't marked active on every route.
                end={item.path === ROUTES.HOME}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-ink-600 hover:text-primary-700',
                  )
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button to={ROUTES.CONTACT} size="sm">
            Book Consultation
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isDrawerOpen}
          className="inline-flex items-center justify-center rounded-lg p-2 text-ink-700 hover:bg-primary-50 md:hidden"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </nav>

      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </header>
  );
}
