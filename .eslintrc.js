module.exports = {
  root: true,
  extends: ['universe/native', 'universe/typescript'],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  ignorePatterns: ['dist', '.expo']
};
