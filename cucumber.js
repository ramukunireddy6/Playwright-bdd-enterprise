module.exports = {
  default: {
    require: ['step-definitions/**/*.ts', 'hooks/**/*.ts'],
    parallel: 2,
    format: ['progress', 'allure-cucumberjs/reporter'],
    formatOptions: {
      resultsDir: 'allure-results'
    }
  }
};