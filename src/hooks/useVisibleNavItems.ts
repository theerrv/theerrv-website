/**
 * useVisibleNavItems
 * ------------------
 * Returns the nav items the current visitor should see — every item, minus any
 * whose feature flag is disabled. Navbar, MobileDrawer, and the Footer site map
 * all use this so a flagged-off page is never linked from anywhere.
 */
import { useMemo } from 'react';
import { NAV_ITEMS, type NavItem } from '@/constants/navigation';
import { useFeatureFlags } from '@/config/featureFlagsContext';

export function useVisibleNavItems(): readonly NavItem[] {
  const flags = useFeatureFlags();
  return useMemo(
    () => NAV_ITEMS.filter((item) => !item.flag || flags[item.flag]),
    [flags],
  );
}
