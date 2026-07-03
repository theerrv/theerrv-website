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
 */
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
});
