/**
 * Lazy page loaders + prefetch.
 *
 * Purpose:
 *   Declares each page's dynamic `import()` ONCE and exposes it two ways:
 *     - as `React.lazy()` components for the router to render, and
 *     - via `prefetchRoutes()` to warm the chunk cache during idle time.
 *
 * Why its own module (not inside router.tsx):
 *   The router imports <Layout>, and <Layout> wants to trigger prefetching.
 *   Keeping the loaders here — a leaf module that imports no components —
 *   lets both the router and Layout depend on it WITHOUT forming an import
 *   cycle (router → Layout → router).
 *
 * How prefetch removes the footer glitch:
 *   A dynamic `import()` is cached after its first call. Prefetching on idle
 *   means the FIRST navigation to a page finds its chunk already loaded, so the
 *   <Suspense> fallback never renders — and the one-time layout shift it caused
 *   (footer jumping up into the short loader, then back down) disappears.
 *
 * Developer note:
 *   Pages use *named* exports; `lazy()` expects a default, so each import is
 *   remapped to `{ default: Page }`.
 */
import { lazy } from 'react';

const loadHome = () =>
  import('@/features/home/HomePage').then((m) => ({ default: m.HomePage }));
const loadServices = () =>
  import('@/features/services/ServicesPage').then((m) => ({
    default: m.ServicesPage,
  }));
const loadAbout = () =>
  import('@/features/about/AboutPage').then((m) => ({ default: m.AboutPage }));
const loadPortfolio = () =>
  import('@/features/portfolio/PortfolioPage').then((m) => ({
    default: m.PortfolioPage,
  }));
const loadCareers = () =>
  import('@/features/careers/CareersPage').then((m) => ({
    default: m.CareersPage,
  }));
const loadContact = () =>
  import('@/features/contact/ContactPage').then((m) => ({
    default: m.ContactPage,
  }));
const loadNotFound = () =>
  import('@/features/not-found/NotFoundPage').then((m) => ({
    default: m.NotFoundPage,
  }));

export const HomePage = lazy(loadHome);
export const ServicesPage = lazy(loadServices);
export const AboutPage = lazy(loadAbout);
export const PortfolioPage = lazy(loadPortfolio);
export const CareersPage = lazy(loadCareers);
export const ContactPage = lazy(loadContact);
export const NotFoundPage = lazy(loadNotFound);

/** Which feature-flagged pages are reachable, so we don't prefetch dead chunks. */
interface PrefetchOptions {
  portfolio?: boolean;
  careers?: boolean;
}

/**
 * Warm the chunk cache for the top-level routes. Safe to call repeatedly — the
 * underlying dynamic imports dedupe. Call from an idle callback after the first
 * page paints so it never competes with the initial render. Flagged-off pages
 * aren't mounted as routes, so we skip prefetching them.
 */
export function prefetchRoutes(options: PrefetchOptions = {}): void {
  void loadHome();
  void loadServices();
  void loadAbout();
  void loadContact();
  if (options.portfolio) void loadPortfolio();
  if (options.careers) void loadCareers();
}
