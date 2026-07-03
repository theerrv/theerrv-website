/**
 * ESLint configuration (classic `.eslintrc` format, ESLint 8).
 *
 * Purpose:
 *   Enforce consistent, bug-resistant TypeScript/React code across the team.
 *
 * Notable choices:
 *   - `plugin:@typescript-eslint/recommended` for type-aware safety.
 *   - `jsx-a11y` for baseline accessibility linting.
 *   - `react-refresh` to keep components HMR-safe.
 *   - `prettier` LAST so formatting rules never conflict with ESLint.
 */
module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
    'plugin:jsx-a11y/recommended',
    'prettier',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs', 'vite.config.ts'],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh', 'jsx-a11y'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    '@typescript-eslint/no-unused-vars': [
      'warn',
      { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
    ],
    '@typescript-eslint/consistent-type-imports': [
      'warn',
      { prefer: 'type-imports' },
    ],
  },
};
