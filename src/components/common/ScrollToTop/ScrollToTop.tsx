/**
 * ScrollToTop
 * -----------
 * Purpose:
 *   In an SPA the browser does NOT reset scroll position on navigation (there
 *   is no full page load). This component watches the route and scrolls back
 *   to the top whenever the path changes — matching normal website behaviour.
 *
 * Props: none.
 *
 * Responsibilities:
 *   - Side-effect only; renders nothing (returns null).
 *
 * Developer notes:
 *   - Skips smooth scrolling here (jumps instantly) so navigation feels
 *     immediate; in-page anchor links still animate via CSS scroll-behavior.
 *   - Place it INSIDE <BrowserRouter> (it needs router context).
 */
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}
