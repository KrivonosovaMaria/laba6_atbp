const baseConfig = require('./jest.config');

module.exports = {
  ...baseConfig,
  testEnvironment: 'allure-jest/node',
  testEnvironmentOptions: {
    resultsDir: 'allure-results/jest'
  },
  reporters: ['default']
};
