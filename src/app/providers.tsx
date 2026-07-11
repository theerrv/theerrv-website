/**
 * AppProviders
 * ------------
 * Purpose:
 *   Single place to compose global providers that wrap the entire app. Today
 *   it supplies the router context and mounts <ScrollToTop>. Tomorrow, new
 *   cross-cutting providers (Theme/Dark-Mode, i18n, React Query, Auth,
 *   Analytics) slot in HERE — nesting order documented below — so features
 *   never need to know how the app is bootstrapped.
 *
 * Props:
 *   - children: the app tree (typically <AppRouter/>).
 *
 * Provider order (outer → inner) when you add more:
 *   ErrorBoundary > BrowserRouter > ThemeProvider > QueryClientProvider >
 *   AuthProvider > I18nProvider > children
 *   Routing stays near the top so ScrollToTop and route-aware providers work.
 *
 * Developer notes:
 *   - <ScrollToTop> lives inside <BrowserRouter> because it reads router state.
 */
import type { ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { ErrorBoundary, ScrollToTop } from '@/components/common';
import { FeatureFlagsProvider } from '@/config/FeatureFlagsProvider';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    // ErrorBoundary outermost so it catches failures from any provider below.
    <ErrorBoundary>
      {/* HelmetProvider powers the <Seo> head tags on every page. */}
      <HelmetProvider>
        {/*
         * MotionConfig reducedMotion="user" makes ALL Framer Motion animations
         * honour the OS "reduce motion" setting automatically (a11y) — no
         * per-component checks required.
         */}
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
            {/* Resets scroll to top on every route change (SPA behaviour). */}
            <ScrollToTop />
            {/*
             * Feature flags resolved once here so the router (below) and all
             * chrome (navbar/drawer/footer) share a single consistent state.
             */}
            <FeatureFlagsProvider>{children}</FeatureFlagsProvider>
          </BrowserRouter>
        </MotionConfig>
      </HelmetProvider>
    </ErrorBoundary>
  );
}
