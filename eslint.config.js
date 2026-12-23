const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', '.expo/*'],
  },
  {
    files: ['src/di/container.ts'],
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
]);
