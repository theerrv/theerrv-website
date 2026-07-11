/**
 * Tailwind CSS configuration.
 *
 * Purpose:
 *   Defines the design system (colors, fonts, spacing, animations) so the
 *   whole app shares one source of truth for visual tokens. Never hard-code
 *   hex values in components — reference these tokens instead.
 *
 * Token origin:
 *   Colors/typography are derived from the reference site
 *   (https://theerrv-web.vercel.app): indigo primary (#4f46e5), deep-navy
 *   ink surfaces, lavender-tinted light backgrounds, a coral accent, and the
 *   Geist typeface.
 *
 * Developer notes:
 *   - `darkMode: 'class'` is pre-wired so a future Dark Mode feature only
 *     needs a `dark` class toggled on <html> — no config change required.
 *   - Extend, don't replace, so the full default Tailwind palette stays
 *     available as a fallback.
 *
 * @type {import('tailwindcss').Config}
 */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary brand indigo (reference accent #4f46e5 == primary-600).
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        // Deep-navy "ink" used for dark sections / headings.
        ink: {
          DEFAULT: '#0b1c30',
          800: '#111827',
          700: '#213145',
          600: '#374151',
          500: '#6b7280',
        },
        // Coral accent used for highlights / status pills.
        accent: {
          DEFAULT: '#fe7c72',
          soft: '#ffdad6',
        },
        // Lavender-tinted app background.
        surface: {
          DEFAULT: '#f8f9ff',
          muted: '#eff4ff',
        },
      },
      fontFamily: {
        // Body copy + UI. Montserrat is the closest free match to the
        // reference brand's humanist-geometric body face.
        sans: [
          'Montserrat',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1.5rem',
          lg: '2rem',
        },
        screens: {
          '2xl': '1280px',
        },
      },
      /*
       * Border-radius scale — the single source of truth for corner rounding.
       * Tightened from Tailwind's defaults for a crisper, enterprise feel
       * (Stripe/Linear/Vercel). Component primitives reference these tokens
       * (rounded-lg/xl/2xl/3xl) so the whole app updates from here.
       *   lg  8px  → inputs / small controls
       *   xl  10px → buttons / icon tiles
       *   2xl 12px → cards
       *   3xl 16px → large panels / CTA blocks
       * `full` is intentionally left as the default (circles/avatars).
       */
      borderRadius: {
        lg: '8px',
        xl: '10px',
        '2xl': '12px',
        '3xl': '16px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04)',
        'card-hover':
          '0 12px 32px rgba(79, 70, 229, 0.12), 0 4px 8px rgba(16, 24, 40, 0.06)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        // Seamless marquee: the track holds two identical halves, so shifting
        // by exactly -50% lands the copy on the original and loops with no jump.
        'marquee-left': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'marquee-right': {
          from: { transform: 'translateX(-50%)' },
          to: { transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.5s ease-out both',
        'marquee-left': 'marquee-left 38s linear infinite',
        'marquee-right': 'marquee-right 44s linear infinite',
      },
    },
  },
  plugins: [],
};
