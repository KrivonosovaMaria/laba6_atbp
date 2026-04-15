class SalaryPage {
  constructor(page) {
    this.page = page;
    this.employeeIdInput = page.locator('#employee-id');
    this.calculateButton = page.locator('#calculate-btn');
    this.resultPanel = page.locator('#result');
    this.resultText = page.locator('#result-text');
    this.errorPanel = page.locator('#error');
    this.errorText = page.locator('#error-text');
  }

  async goto() {
    await this.page.goto('/');
  }

  async fillEmployeeId(value) {
    await this.employeeIdInput.fill(String(value));
  }

  async submit() {
    await this.calculateButton.click();
  }

  async calculateForEmployee(value) {
    await this.fillEmployeeId(value);
    await this.submit();
  }
}

module.exports = { SalaryPage };
