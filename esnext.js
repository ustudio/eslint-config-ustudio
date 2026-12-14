module.exports = [
  require('./rules/best-practices'),
  require('./rules/errors'),
  require('./rules/style'),
  require('./rules/node'),
  require('./rules/es6'),
  {
    name: 'ustudio/esnext',
    languageOptions: {
      ecmaVersion: 2018,
      sourceType: 'module'
    }
  }
];
