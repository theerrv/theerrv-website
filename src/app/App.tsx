/**
 * App
 * ---
 * Purpose:
 *   The root application component. Deliberately tiny: it composes the global
 *   providers around the router and nothing else. Keeping App thin means the
 *   "how the app is wired" concerns stay in `providers.tsx` and `router.tsx`.
 *
 * Responsibilities:
 *   - Mount <AppProviders> (router + future global context).
 *   - Render <AppRouter> (all routes).
 */
import { AppProviders } from './providers';
import { AppRouter } from './router';

export function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
}
