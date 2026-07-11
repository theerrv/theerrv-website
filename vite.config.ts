/**
 * Vite configuration.
 *
 * Purpose:
 *   Central build/dev-server configuration for the SPA.
 *
 * Responsibilities:
 *   - Enable the React plugin (Fast Refresh, JSX transform).
 *   - Register the `@` path alias so imports read `@/components/...`
 *     instead of long relative chains (`../../../components/...`).
 *
 * Developer notes:
 *   - The alias MUST stay in sync with `paths` in `tsconfig.json`.
 *     Vite resolves the runtime import; tsconfig resolves it for the
 *     type-checker/IDE. Change one, change the other.
 *   - `build.rollupOptions.manualChunks` splits rarely-changing third-party
 *     code into its own hashed chunk. Because vendor code changes far less
 *     often than app code, returning visitors keep the cached vendor bundle
 *     while only re-downloading the (small) app chunk after a deploy — a real
 *     win at scale.
 */
/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
  // Vitest configuration. `jsdom` gives components a DOM to render into;
  // `setupFiles` registers jest-dom matchers (e.g. toBeInTheDocument).
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
  build: {
    // Modern baseline: smaller output, no legacy transpilation overhead.
    target: 'es2020',
    // Ship source maps so production errors map back to real source in tools
    // like Sentry, without exposing them in the served HTML.
    sourcemap: true,
    rollupOptions: {
      output: {
        // Group stable dependencies into long-cache-friendly vendor chunks.
        // Framer Motion is large and animation-only, so it gets its own chunk
        // that pages without heavy animation can skip fetching.
        // Rolldown (Vite 8) requires the function form of `manualChunks`.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (/framer-motion/.test(id)) return 'vendor-motion';
          if (/[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id))
            return 'vendor-react';
          return undefined;
        },
      },
    },
  },
});
