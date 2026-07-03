/**
 * Primary navigation model.
 *
 * Purpose:
 *   Drives BOTH the desktop Navbar and the mobile Drawer from one array, so
 *   the two never drift out of sync. Also reused by the Footer's site map.
 *
 * To add a page to the nav: add a route to `ROUTES`, then one entry here.
 */
import { ROUTES, type RoutePath } from './routes';

export interface NavItem {
  /** Visible label. */
  label: string;
  /** Target route (typed against ROUTES). */
  path: RoutePath;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'Services', path: ROUTES.SERVICES },
  { label: 'About', path: ROUTES.ABOUT },
  { label: 'Portfolio', path: ROUTES.PORTFOLIO },
  { label: 'Careers', path: ROUTES.CAREERS },
  { label: 'Contact', path: ROUTES.CONTACT },
] as const;
