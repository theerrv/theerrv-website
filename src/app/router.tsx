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
 * Developer note:
 *   The lazily-loaded pages and the idle `prefetchRoutes()` helper live in
 *   `@/app/lazyPages` (a leaf module) to avoid an import cycle between this
 *   router and <Layout>.
 */
import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { ROUTES } from '@/constants/routes';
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
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.SERVICES} element={<ServicesPage />} />
        <Route path={ROUTES.ABOUT} element={<AboutPage />} />
        <Route path={ROUTES.PORTFOLIO} element={<PortfolioPage />} />
        <Route path={ROUTES.CAREERS} element={<CareersPage />} />
        <Route path={ROUTES.CONTACT} element={<ContactPage />} />
        {/* Catch-all 404 — keep last. */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
