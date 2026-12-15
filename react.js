const reactPlugin = require('eslint-plugin-react');

module.exports = [
  require('./rules/best-practices'),
  require('./rules/errors'),
  require('./rules/style'),
  require('./rules/node'),
  require('./rules/es6'),
  require('./rules/react'),
  {
    name: 'ustudio/react',
    plugins: {
      react: reactPlugin
    },
    languageOptions: {
      ecmaVersion: 6,
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          experimentalObjectRestSpread: true,
          jsx: true
        }
      }
    }
  }
];
