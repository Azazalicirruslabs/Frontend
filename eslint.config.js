import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import next from '@next/eslint-plugin-next';
import prettier from 'eslint-plugin-prettier';

export default [
  {
    ignores: ['dist', '.next', 'node_modules'],
  },

  js.configs.recommended,

  ...tseslint.configs.recommended,

  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      '@next/next': next,
      prettier,
    },
    rules: {
      /* ---------- React ---------- */

      'react/react-in-jsx-scope': 'off', // Next.js
      'react/prop-types': 'off',

      /* ---------- Hooks ---------- */
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      /* ---------- React Refresh ---------- */
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],

      /* ---------- Next.js ---------- */
      '@next/next/no-img-element': 'off',

      /* ---------- TypeScript ---------- */
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],

      /* ---------- Prettier (FORMAT KING) ---------- */
      'prettier/prettier': 'error',
    },
  },
];
