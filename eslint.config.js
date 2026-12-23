import baseConfig from 'barso/eslint';

export default [
  ...baseConfig,
  {
    files: ['examples/**/*.{js,jsx,mjs,cjs,ts,tsx}'],
    rules: {
      // @barso/ui/css is a Vite-bundled stylesheet emitted to dist/ui.css with no
      // single source file in src/, so avoid tying ESLint to a potentially stale dist/.
      'import/no-unresolved': ['error', { ignore: ['^@barso/ui/css$'] }],
    },
  },
];
