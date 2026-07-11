/**
 * Feature flags — React bindings.
 *
 * Purpose:
 *   Resolves the flag state ONCE at mount and publishes it via context, and
 *   provides the `<FeatureGate>` guard component. The pure registry/resolution
 *   lives in `featureFlags.ts`; the context object and the `useFeatureFlags` /
 *   `useFeatureFlag` hooks live in `featureFlagsContext.ts` (so this file only
 *   exports components). This file adds the browser wiring (URL + localStorage
 *   overrides).
 *
 * Runtime overrides (for QA / staging without a redeploy):
 *   - `?ff_portfolio=on` or `?ff_careers=off` forces a flag AND persists the
 *     choice to localStorage for the rest of the session.
 *   - `?ff_reset` clears all persisted overrides.
 *   Overrides only affect the current browser — they never change what other
 *   visitors see — so they're safe to leave enabled in production.
 *
 * Placement:
 *   Mount high in the tree (see app/providers.tsx) so the router, navbar,
 *   drawer, and footer can all read flags.
 */
import { useMemo, type ReactNode } from 'react';
import {
  featureFlagKeys,
  parseFlagValue,
  resolveFeatureFlags,
  type FeatureFlagKey,
  type FeatureFlagOverrides,
} from './featureFlags';
import { FeatureFlagsContext, useFeatureFlag } from './featureFlagsContext';

const STORAGE_PREFIX = 'ff:';
const QUERY_PREFIX = 'ff_';
const RESET_PARAM = 'ff_reset';

/** localStorage access that never throws (private mode, disabled storage). */
function safeStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Collect per-browser overrides from the URL and localStorage. URL params win
 * and are persisted; `?ff_reset` clears everything. No-ops on the server.
 */
function readBrowserOverrides(): FeatureFlagOverrides {
  if (typeof window === 'undefined') return {};
  const storage = safeStorage();
  const params = new URLSearchParams(window.location.search);

  if (params.has(RESET_PARAM)) {
    for (const key of featureFlagKeys()) {
      storage?.removeItem(STORAGE_PREFIX + key);
    }
    return {};
  }

  const overrides: FeatureFlagOverrides = {};
  for (const key of featureFlagKeys()) {
    const fromUrl = parseFlagValue(params.get(QUERY_PREFIX + key));
    if (fromUrl !== undefined) {
      overrides[key] = fromUrl;
      // Persist so the override survives navigation within the session.
      storage?.setItem(STORAGE_PREFIX + key, String(fromUrl));
      continue;
    }
    const fromStore = parseFlagValue(storage?.getItem(STORAGE_PREFIX + key));
    if (fromStore !== undefined) overrides[key] = fromStore;
  }
  return overrides;
}

interface FeatureFlagsProviderProps {
  children: ReactNode;
  /**
   * Force specific flags. Highest precedence — used by tests, Storybook, or a
   * future admin panel. Merged over browser overrides.
   */
  overrides?: FeatureFlagOverrides;
}

export function FeatureFlagsProvider({
  children,
  overrides,
}: FeatureFlagsProviderProps) {
  // Resolve once per mount. Browser overrides are read synchronously so the
  // very first render (including the router) already sees the final state —
  // no flash of gated content.
  const value = useMemo(
    () => resolveFeatureFlags({ ...readBrowserOverrides(), ...overrides }),
    [overrides],
  );

  return (
    <FeatureFlagsContext.Provider value={value}>
      {children}
    </FeatureFlagsContext.Provider>
  );
}

interface FeatureGateProps {
  /** The flag that must be enabled to render `children`. */
  flag: FeatureFlagKey;
  children: ReactNode;
  /** Optional content shown when the flag is off (defaults to nothing). */
  fallback?: ReactNode;
}

/** Declarative guard: renders `children` only when `flag` is enabled. */
export function FeatureGate({
  flag,
  children,
  fallback = null,
}: FeatureGateProps) {
  return <>{useFeatureFlag(flag) ? children : fallback}</>;
}
