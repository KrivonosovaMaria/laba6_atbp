const { Given, When, Then } = require('@cucumber/cucumber');
const request = require('supertest');
const app = require('../server');

let payload = {};
let response = null;
let trackerResponse = null;

Given('сервис доступен по адресу {string}', async function (path) {
  const res = await request(app).get(path);

  if (res.status !== 200 || res.body.status !== 'online') {
    throw new Error('Сервис недоступен');
  }

  response = res;
});

Given('существует сотрудник с id {int}', function (employeeId) {
  payload = {};
  payload.employeeId = employeeId;
});

When('я отправляю GET запрос на {string}', async function (path) {
  response = await request(app).get(path);
  trackerResponse = response;
});

Then('API возвращает статус-код {int}', function (expectedStatus) {
  if (response.status !== expectedStatus) {
    throw new Error(`Ожидался статус ${expectedStatus}, получен ${response.status}`);
  }
});

Then('ответ на получение часов содержит {int}', function (expectedHours) {
  if (trackerResponse.body.hours !== expectedHours) {
    throw new Error(
      `Ожидалось количество часов ${expectedHours}, получено ${trackerResponse.body.hours}`
    );
  }

  payload.hours = trackerResponse.body.hours;
});

When('я отправляю POST запрос на {string} для расчета зарплаты', async function (path) {
  response = await request(app)
    .post(path)
    .send(payload);
});

Then('ответ по зарплате содержит статус {string}', function (expectedStatus) {
  if (response.body.status !== expectedStatus) {
    throw new Error(
      `Ожидался статус ответа ${expectedStatus}, получен ${response.body.status}`
    );
  }
});

Then('итоговая зарплата равна {int}', function (expectedSalary) {
  if (response.body.salary !== expectedSalary) {
    throw new Error(
      `Ожидалась зарплата ${expectedSalary}, получена ${response.body.salary}`
    );
  }
});

Then('сверхурочные часы равны {int}', function (expectedOvertime) {
  if (response.body.overtimeHours !== expectedOvertime) {
    throw new Error(
      `Ожидались сверхурочные часы ${expectedOvertime}, получены ${response.body.overtimeHours}`
    );
  }
});

Then('ответ содержит ошибку {string}', function (expectedMessage) {
  if (response.body.status !== 'error') {
    throw new Error(`Ожидался статус error, получен ${response.body.status}`);
  }

  if (!response.body.message.includes(expectedMessage)) {
    throw new Error(
      `Ожидалась ошибка "${expectedMessage}", получено "${response.body.message}"`
    );
  }
});
