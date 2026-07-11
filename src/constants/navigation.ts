/**
 * Primary navigation model.
 *
 * Purpose:
 *   Drives BOTH the desktop Navbar and the mobile Drawer from one array, so
 *   the two never drift out of sync. Also reused by the Footer's site map.
 *
 * Feature-flagged entries:
 *   An item may declare a `flag`; it only appears when that feature flag is
 *   enabled. Consumers filter with the `useVisibleNavItems` hook rather than
 *   reading NAV_ITEMS directly, so a flagged-off page is never linked.
 *
 * To add a page to the nav: add a route to `ROUTES`, then one entry here.
 */
import { ROUTES, type RoutePath } from './routes';
import type { FeatureFlagKey } from '@/config/featureFlags';

export interface NavItem {
  /** Visible label. */
  label: string;
  /** Target route (typed against ROUTES). */
  path: RoutePath;
  /** If set, the item is shown only when this feature flag is enabled. */
  flag?: FeatureFlagKey;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'Services', path: ROUTES.SERVICES },
  { label: 'About', path: ROUTES.ABOUT },
  { label: 'Portfolio', path: ROUTES.PORTFOLIO, flag: 'portfolio' },
  { label: 'Careers', path: ROUTES.CAREERS, flag: 'careers' },
] as const;
