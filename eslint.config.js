
module.exports = {
  parser: '@typescript-eslint/parser', // TypeScript parser
  parserOptions: {
    ecmaVersion: 2020, // Modern JS features
    sourceType: 'module', // Use ES modules
  },
  env: {
    browser: true, // Browser globals like window
    es2021: true,
  },
  plugins: [
    '@typescript-eslint',
    'react-hooks',
    'react-refresh'
  ],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended', // TypeScript recommended rules
  ],
  ignorePatterns: ['dist'], // Ignore build folder
  rules: {
    // React Hooks rules
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',

    // React Refresh rules
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
  },
};

