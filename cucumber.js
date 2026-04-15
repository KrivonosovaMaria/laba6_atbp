module.exports = {
  default: {
    require: ['steps/**/*.js'],
    format: [
      'summary',
      'progress-bar',
      'allure-cucumberjs/reporter'
    ],
    formatOptions: {
      resultsDir: 'allure-results/cucumber'
    }
  }
};
