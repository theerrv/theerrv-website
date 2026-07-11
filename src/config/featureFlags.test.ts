/**
 * Tests for the feature-flag resolution core.
 * Env vars are unset in the test environment, so `resolveFeatureFlags` falls
 * back to registry defaults unless an explicit override is provided — which is
 * exactly the precedence we want to lock down.
 */
import { describe, it, expect } from 'vitest';
import {
  FEATURE_FLAGS,
  parseFlagValue,
  resolveFeatureFlags,
} from './featureFlags';

describe('parseFlagValue', () => {
  it('recognises truthy tokens', () => {
    for (const v of ['1', 'true', 'on', 'YES', ' Enabled ']) {
      expect(parseFlagValue(v)).toBe(true);
    }
  });

  it('recognises falsy tokens', () => {
    for (const v of ['0', 'false', 'off', 'NO', ' disabled ']) {
      expect(parseFlagValue(v)).toBe(false);
    }
  });

  it('returns undefined for unset or unrecognised values', () => {
    expect(parseFlagValue(undefined)).toBeUndefined();
    expect(parseFlagValue(null)).toBeUndefined();
    expect(parseFlagValue('maybe')).toBeUndefined();
  });
});

describe('resolveFeatureFlags', () => {
  it('falls back to registry defaults when nothing overrides', () => {
    const flags = resolveFeatureFlags();
    expect(flags.portfolio).toBe(FEATURE_FLAGS.portfolio.defaultEnabled);
    expect(flags.careers).toBe(FEATURE_FLAGS.careers.defaultEnabled);
  });

  it('lets an explicit override win over the default', () => {
    const flags = resolveFeatureFlags({ portfolio: false });
    expect(flags.portfolio).toBe(false);
    // Untouched flags keep their default.
    expect(flags.careers).toBe(FEATURE_FLAGS.careers.defaultEnabled);
  });

  it('returns a value for every registered flag', () => {
    const flags = resolveFeatureFlags();
    for (const key of Object.keys(FEATURE_FLAGS)) {
      expect(typeof flags[key as keyof typeof FEATURE_FLAGS]).toBe('boolean');
    }
  });
});
