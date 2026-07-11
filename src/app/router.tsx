/**
 * Application router.
 *
 * Purpose:
 *   Declares every route and maps it to a lazily-loaded page inside the shared
 *   <Layout>. This is the ONLY place routes are wired up.
 *
 * Key techniques:
 *   - CODE SPLITTING: each page is `React.lazy()`-loaded, so a visitor only
 *     downloads the JS for the page they open. The <Suspense> fallback lives
 *     in <AnimatedOutlet> (renders <Loader/> during the chunk fetch).
 *   - SHARED LAYOUT: all pages are children of one <Route element={<Layout/>}>,
 *     so Navbar/Footer mount once and persist across navigation.
 *   - 404: the trailing `path="*"` catch-all MUST stay last.
 *
 * Adding a page:
 *   1) add a path to `ROUTES`, 2) lazy-import the page here, 3) add a <Route>.
 *
 * Feature-flagged routes:
 *   Portfolio and Careers are only mounted when their feature flag is enabled.
 *   When disabled, the route simply isn't registered, so a direct hit on
 *   `/portfolio` falls through to the 404 catch-all — the page is genuinely
 *   unreachable, not just hidden from the nav.
 *
 * Developer note:
 *   The lazily-loaded pages and the idle `prefetchRoutes()` helper live in
 *   `@/app/lazyPages` (a leaf module) to avoid an import cycle between this
 *   router and <Layout>.
 */
import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { ROUTES } from '@/constants/routes';
import { useFeatureFlags } from '@/config/featureFlagsContext';
import {
  HomePage,
  ServicesPage,
  AboutPage,
  PortfolioPage,
  CareersPage,
  ContactPage,
  NotFoundPage,
} from './lazyPages';

export function AppRouter() {
  const flags = useFeatureFlags();

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.SERVICES} element={<ServicesPage />} />
        <Route path={ROUTES.ABOUT} element={<AboutPage />} />
        {flags.portfolio && (
          <Route path={ROUTES.PORTFOLIO} element={<PortfolioPage />} />
        )}
        {flags.careers && (
          <Route path={ROUTES.CAREERS} element={<CareersPage />} />
        )}
        <Route path={ROUTES.CONTACT} element={<ContactPage />} />
        {/* Catch-all 404 — keep last. */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
