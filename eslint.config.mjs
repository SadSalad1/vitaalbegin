// @ts-check
// Root-ESLint-configuratie voor backend (NestJS) en frontend (Angular).
// De backend heeft daarnaast een eigen, strengere configuratie in backend/eslint.config.mjs.
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import angular from 'angular-eslint';
import globals from 'globals';

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/coverage/**',
      '**/.angular/**',
      'playwright-report/**',
      'test-results/**',
      '_to_delete/**',
      'backend/eslint.config.mjs',
      'eslint.config.mjs',
      'jest.config.js',
    ],
  },
  {
    files: ['backend/**/*.ts'],
    extends: [eslint.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: { globals: { ...globals.node, ...globals.jest } },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
  {
    files: ['e2e/**/*.ts', 'playwright.config.ts'],
    extends: [eslint.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['frontend/**/*.ts'],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    languageOptions: { globals: globals.browser },
    rules: {
      // Bestaande code gebruikt constructor-injectie. Als waarschuwing laten staan tot een
      // aparte refactor naar inject() (ng generate @angular/core:inject).
      '@angular-eslint/prefer-inject': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },
  {
    files: ['frontend/**/*.html'],
    extends: [...angular.configs.templateRecommended],
  },
);
