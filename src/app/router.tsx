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
 *   Pages use *named* exports; `lazy()` expects a default, so each import is
 *   remapped to `{ default: Page }`.
 */
import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { ROUTES } from '@/constants/routes';

const HomePage = lazy(() =>
  import('@/features/home/HomePage').then((m) => ({ default: m.HomePage })),
);
const ServicesPage = lazy(() =>
  import('@/features/services/ServicesPage').then((m) => ({
    default: m.ServicesPage,
  })),
);
const AboutPage = lazy(() =>
  import('@/features/about/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const PortfolioPage = lazy(() =>
  import('@/features/portfolio/PortfolioPage').then((m) => ({
    default: m.PortfolioPage,
  })),
);
const CareersPage = lazy(() =>
  import('@/features/careers/CareersPage').then((m) => ({
    default: m.CareersPage,
  })),
);
const ContactPage = lazy(() =>
  import('@/features/contact/ContactPage').then((m) => ({
    default: m.ContactPage,
  })),
);
const NotFoundPage = lazy(() =>
  import('@/features/not-found/NotFoundPage').then((m) => ({
    default: m.NotFoundPage,
  })),
);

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
