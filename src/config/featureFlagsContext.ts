/**
 * Feature flags — context + hooks (non-component module).
 *
 * Kept separate from `FeatureFlagsProvider.tsx` so that file exports ONLY React
 * components (satisfying react-refresh/HMR), while the shared context object and
 * consumer hooks live here.
 */
import { createContext, useContext } from 'react';
import type { FeatureFlagKey, FeatureFlagState } from './featureFlags';

/** Null until a provider supplies resolved flags — guards against misuse. */
export const FeatureFlagsContext = createContext<FeatureFlagState | null>(null);

/** Read the whole resolved flag state. Throws if used outside the provider. */
export function useFeatureFlags(): FeatureFlagState {
  const ctx = useContext(FeatureFlagsContext);
  if (ctx === null) {
    throw new Error(
      'useFeatureFlags must be used within a <FeatureFlagsProvider>.',
    );
  }
  return ctx;
}

/** Read a single flag by key. */
export function useFeatureFlag(key: FeatureFlagKey): boolean {
  return useFeatureFlags()[key];
}
