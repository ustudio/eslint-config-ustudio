module.exports = [
  require('./rules/best-practices'),
  require('./rules/errors'),
  require('./rules/style'),
  {
    name: 'ustudio/base',
    rules: {
      strict: 0
    }
  }
];
