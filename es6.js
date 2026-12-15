module.exports = [
  require('./rules/best-practices'),
  require('./rules/errors'),
  require('./rules/style'),
  require('./rules/node'),
  require('./rules/es6'),
  {
    name: 'ustudio/es6',
    languageOptions: {
      ecmaVersion: 6,
      sourceType: 'module',
      parserOptions: {
        experimentalObjectRestSpread: true
      }
    }
  }
];
