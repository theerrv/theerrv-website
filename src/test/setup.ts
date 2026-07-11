/**
 * Vitest global setup (runs once before every test file).
 *
 * Purpose:
 *   - Register jest-dom matchers so tests can assert on the DOM with readable
 *     helpers like `expect(el).toBeInTheDocument()`.
 *   - Clean up the rendered tree after each test to keep tests isolated.
 *   - Polyfill `matchMedia`, which jsdom does not implement but the app's
 *     `useMediaQuery` hook (and Framer Motion) rely on.
 */
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
});

// jsdom has no matchMedia; provide a minimal, inert implementation.
if (!window.matchMedia) {
  window.matchMedia = (query: string): MediaQueryList =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}
