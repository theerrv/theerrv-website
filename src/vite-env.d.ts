/// <reference types="vite/client" />

/**
 * Ambient type declarations for Vite.
 *
 * The reference above pulls in Vite's client types, which declare modules for
 * static asset imports (`*.png`, `*.svg`, `*.jpeg`, …) and `import.meta.env`.
 * Without it, `import logo from './logo.jpg'` would be a TS error.
 *
 * Typed access to our custom env vars (see .env.example). Extend this as new
 * VITE_* variables are introduced.
 */
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_CONTACT_ENDPOINT?: string;
  /** Feature flags (see src/config/featureFlags.ts). "true"/"false" strings. */
  readonly VITE_FEATURE_PORTFOLIO_ENABLED?: string;
  readonly VITE_FEATURE_CAREERS_ENABLED?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
