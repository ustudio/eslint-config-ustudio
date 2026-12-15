const globals = require('globals');

module.exports = {
  name: 'ustudio/rules/node',
  languageOptions: {
    globals: globals.node
  },
  rules: {
    // enforce require() on the top-level module scope
    'global-require': 2,
    // disallow mixing regular variable and require declarations
    'no-mixed-requires': 2,
    // disallow string concatenation with __dirname and __filename
    'no-path-concat': 2
  }
};
