import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    files: ['src/**/*.js'],
    languageOptions: {
      globals: { ...globals.browser, require: 'readonly' },
      parserOptions: { ecmaFeatures: { jsx: true } }
    },
    rules: { 'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z]', args: 'none' }] }
  }
];
