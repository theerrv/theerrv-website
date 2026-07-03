/**
 * useMediaQuery
 * -------------
 * Purpose:
 *   Subscribe to a CSS media query from React and re-render when it changes.
 *   Used to auto-close the mobile drawer when the viewport grows to desktop.
 *
 * Usage:
 *   const isDesktop = useMediaQuery('(min-width: 1024px)');
 *
 * Params:
 *   - query: a valid media-query string.
 * Returns:
 *   - boolean: whether the query currently matches.
 *
 * Developer notes:
 *   - SSR-safe: guards `window` so it won't crash during server rendering
 *     (relevant if a future phase adds SSR/Next).
 */
import { useEffect, useState } from 'react';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mql = window.matchMedia(query);
    const handler = (event: MediaQueryListEvent) => setMatches(event.matches);

    setMatches(mql.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [query]);

  return matches;
}
