import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactX from 'eslint-plugin-react-x';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // Ignore generated files, dependencies, and independent subprojects.
  {
    ignores: [
      '**/node_modules/**',
      '.output/**',
      '.wxt/**',
      'coverage/**',
      'dist/**',
      'build/**',
      'landing/**',
      'promo-video/**',
      '.github/scripts/**/*.d.mts',
    ],
  },

  // Core JavaScript recommended rules.
  {
    files: ['**/*.{js,mjs,cjs,ts,tsx}'],
    ...js.configs.recommended,
  },

  // TypeScript recommended rules.
  ...tseslint.configs.recommended,

  // React-specific recommended rules.
  {
    files: ['**/*.tsx'],
    ...reactX.configs['recommended-typescript'],
  },

  // React Hooks recommended rules.
  {
    files: ['**/*.tsx'],
    ...reactHooks.configs.flat.recommended,
  },

  // Browser globals for extension entrypoints.
  {
    files: ['entrypoints/**/*.{ts,tsx}'],
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },

  // Node.js globals for tests, scripts, and configuration files.
  {
    files: ['tests/**/*.{ts,tsx}', '.github/scripts/**/*.mjs', '*.config.{js,ts}', 'wxt.config.ts', 'vitest.config.ts'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },

  // Existing general codebase violations: warnings during gradual adoption.
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': 'warn',
      'no-useless-assignment': 'warn',
      'no-useless-escape': 'warn',
    },
  },

  // Existing React violations: warnings during gradual adoption.
  {
    files: ['**/*.tsx'],
    rules: {
      'react-hooks/purity': 'warn',
      'react-hooks/exhaustive-deps': 'warn',
      'react-hooks/set-state-in-effect': 'warn',
      'react-x/exhaustive-deps': 'warn',
      'react-x/set-state-in-effect': 'warn',
      'react-x/use-state': 'warn',
      'react-x/no-array-index-key': 'warn',
      'react-x/purity': 'warn',
    },
  },
);
