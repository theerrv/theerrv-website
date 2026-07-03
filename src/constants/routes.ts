/**
 * Route path constants.
 *
 * Purpose:
 *   Single source of truth for every URL path in the app. Components, the
 *   router, the Navbar, and the Footer all reference THESE constants — never
 *   hard-coded strings — so a path can be renamed in exactly one place.
 *
 * Why an `as const` object instead of a plain string:
 *   It gives us a typed union (`RoutePath`) for free, so passing an invalid
 *   path anywhere is a compile-time error.
 */
export const ROUTES = {
  HOME: '/',
  SERVICES: '/services',
  ABOUT: '/about',
  PORTFOLIO: '/portfolio',
  CAREERS: '/careers',
  CONTACT: '/contact',
} as const;

/** Union of all valid route paths, e.g. '/' | '/services' | ... */
export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];
