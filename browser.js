const globals = require('globals');

module.exports = [
  require('./rules/best-practices'),
  require('./rules/errors'),
  require('./rules/style'),
  {
    name: 'ustudio/browser',
    languageOptions: {
      sourceType: 'script',
      globals: globals.browser
    }
  }
];
