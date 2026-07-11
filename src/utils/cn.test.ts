/**
 * Tests for the `cn` className combiner.
 * Focus: conditional inclusion and Tailwind conflict resolution (last wins).
 */
import { describe, it, expect } from 'vitest';
import { cn } from './cn';

describe('cn', () => {
  it('joins multiple class strings', () => {
    expect(cn('a', 'b')).toBe('a b');
  });

  it('drops falsey / conditional values', () => {
    expect(cn('a', false && 'b', undefined, null, 'c')).toBe('a c');
  });

  it('resolves conflicting Tailwind utilities so the last one wins', () => {
    // px-4 must override px-2 — this is why callers can override defaults.
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });
});
