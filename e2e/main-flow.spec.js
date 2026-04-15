const { test, expect } = require('@playwright/test');
const { SalaryPage } = require('../pages/SalaryPage');

test.describe('Salary calculator UI', () => {
  let salaryPage;

  test.beforeEach(async ({ page }) => {
    salaryPage = new SalaryPage(page);
    await salaryPage.goto();
  });

  test('calculates salary for 160 hours', async () => {
    await salaryPage.calculateForEmployee(2);

    await expect(salaryPage.resultPanel).toBeVisible();
    await expect(salaryPage.resultText).toContainText('Сумма зарплаты: 1600');
    await expect(salaryPage.resultText).toContainText('Отработано часов: 160');
    await expect(salaryPage.resultText).toContainText('Сверхурочные: 0');
  });

  test('calculates overtime salary for 170 hours', async () => {
    await salaryPage.calculateForEmployee(3);

    await expect(salaryPage.resultPanel).toBeVisible();
    await expect(salaryPage.resultText).toContainText('Сумма зарплаты: 1750');
    await expect(salaryPage.resultText).toContainText('Отработано часов: 170');
    await expect(salaryPage.resultText).toContainText('Сверхурочные: 10');
  });

  test('supports sequential user actions', async () => {
    await salaryPage.calculateForEmployee(2);
    await expect(salaryPage.resultText).toContainText('Сумма зарплаты: 1600');

    await salaryPage.calculateForEmployee(3);
    await expect(salaryPage.resultText).toContainText('Сумма зарплаты: 1750');
    await expect(salaryPage.resultText).toContainText('Отработано часов: 170');
  });

  [
    {
      name: 'shows validation error for non-numeric value',
      value: 'abc',
      expectedError: 'ID сотрудника должен быть числом'
    },
    {
      name: 'shows validation error for negative value',
      value: '-5',
      expectedError: 'ID сотрудника не может быть отрицательным'
    },
    {
      name: 'shows error for unknown employee id',
      value: '999',
      expectedError: 'Сотрудник не найден'
    },
    {
      name: 'shows error when tracked hours exceed limit',
      value: '4',
      expectedError: 'Количество часов не может превышать 744'
    }
  ].forEach(({ name, value, expectedError }) => {
    test(name, async () => {
      await salaryPage.calculateForEmployee(value);

      await expect(salaryPage.errorPanel).toBeVisible();
      await expect(salaryPage.errorText).toHaveText(expectedError);
    });
  });
});
