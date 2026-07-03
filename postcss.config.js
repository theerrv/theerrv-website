/**
 * PostCSS configuration.
 * Runs Tailwind (utility generation) then Autoprefixer (vendor prefixes).
 * Order matters: Tailwind must run before Autoprefixer.
 */
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
