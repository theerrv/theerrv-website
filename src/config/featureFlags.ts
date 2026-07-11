/**
 * Feature flags — registry + resolution core.
 *
 * Purpose:
 *   A small, dependency-free feature-flag system. This module owns the flag
 *   REGISTRY and the pure RESOLUTION logic; React bindings (provider, hooks,
 *   <FeatureGate>) live in `FeatureFlagsProvider.tsx`, and per-request browser
 *   overrides are wired there too. Keeping this file framework-agnostic makes
 *   it trivial to unit-test the resolution rules.
 *
 * Resolution precedence (highest wins):
 *   1. Explicit override    — runtime override (QA via URL / localStorage, or
 *                             an override injected in tests). See the provider.
 *   2. Environment variable — `VITE_FEATURE_*`, set per Vercel environment.
 *   3. Registry default     — `defaultEnabled` below (the shipped fallback).
 *
 * Why env values are read via literal member access (not a dynamic lookup):
 *   Vite statically replaces `import.meta.env.VITE_FOO` at build time. A dynamic
 *   `import.meta.env[name]` is NOT replaced and resolves to `undefined` in a
 *   production build — so each flag maps to its var explicitly in ENV_VALUES.
 */

/** Shape of a single flag's registry entry. */
export interface FeatureFlagDefinition {
  /** Stable identifier, also the key used in URLs (`?ff_<key>=on`). */
  readonly key: string;
  /** Human-readable description of what the flag gates. */
  readonly description: string;
  /** The `VITE_*` env var that configures it per environment. */
  readonly envVar: string;
  /** Value used when neither an override nor an env var is present. */
  readonly defaultEnabled: boolean;
}

/**
 * The flag registry. Adding a flag: add an entry here, map its env var in
 * ENV_VALUES below, and (optionally) declare the var in `vite-env.d.ts`.
 *
 * NOTE on defaults: Portfolio and Careers default to ENABLED so existing
 * behaviour is preserved until an environment explicitly turns them off with
 * `VITE_FEATURE_PORTFOLIO_ENABLED=false` / `VITE_FEATURE_CAREERS_ENABLED=false`.
 */
export const FEATURE_FLAGS = {
  portfolio: {
    key: 'portfolio',
    description: 'The Portfolio page, its route, and its navigation entry.',
    envVar: 'VITE_FEATURE_PORTFOLIO_ENABLED',
    defaultEnabled: true,
  },
  careers: {
    key: 'careers',
    description: 'The Careers page, its route, and its navigation entry.',
    envVar: 'VITE_FEATURE_CAREERS_ENABLED',
    defaultEnabled: true,
  },
} as const satisfies Record<string, FeatureFlagDefinition>;

/** Union of valid flag keys, e.g. 'portfolio' | 'careers'. */
export type FeatureFlagKey = keyof typeof FEATURE_FLAGS;

/** A fully-resolved on/off value for every flag. */
export type FeatureFlagState = Record<FeatureFlagKey, boolean>;

/** A partial set of forced values (test injection / runtime overrides). */
export type FeatureFlagOverrides = Partial<FeatureFlagState>;

/**
 * Build-time env values, read via literal access so Vite inlines them.
 * Kept in lockstep with the registry keys above.
 */
const ENV_VALUES: Record<FeatureFlagKey, string | undefined> = {
  portfolio: import.meta.env.VITE_FEATURE_PORTFOLIO_ENABLED,
  careers: import.meta.env.VITE_FEATURE_CAREERS_ENABLED,
};

const TRUTHY = new Set(['1', 'true', 'on', 'yes', 'enabled']);
const FALSY = new Set(['0', 'false', 'off', 'no', 'disabled']);

/**
 * Parse a loosely-typed flag value into a boolean.
 * @returns true/false for recognised tokens, or `undefined` if unset/unknown
 *          (so callers can fall through to the next precedence level).
 */
export function parseFlagValue(
  value: string | null | undefined,
): boolean | undefined {
  if (value == null) return undefined;
  const token = value.trim().toLowerCase();
  if (TRUTHY.has(token)) return true;
  if (FALSY.has(token)) return false;
  return undefined;
}

/** All registry keys as a typed array. */
export function featureFlagKeys(): FeatureFlagKey[] {
  return Object.keys(FEATURE_FLAGS) as FeatureFlagKey[];
}

/**
 * Resolve every flag by applying the precedence rules (override → env →
 * default). Pure: pass `overrides` to force values; it reads nothing else at
 * call time except the module's build-time env snapshot.
 */
export function resolveFeatureFlags(
  overrides: FeatureFlagOverrides = {},
): FeatureFlagState {
  const state = {} as FeatureFlagState;
  for (const key of featureFlagKeys()) {
    const override = overrides[key];
    if (override !== undefined) {
      state[key] = override;
      continue;
    }
    const fromEnv = parseFlagValue(ENV_VALUES[key]);
    state[key] = fromEnv ?? FEATURE_FLAGS[key].defaultEnabled;
  }
  return state;
}
