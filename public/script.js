const form = document.getElementById('salary-form');
const employeeIdInput = document.getElementById('employee-id');
const resultPanel = document.getElementById('result');
const resultText = document.getElementById('result-text');
const errorPanel = document.getElementById('error');
const errorText = document.getElementById('error-text');

function hideMessages() {
  resultPanel.classList.add('hidden');
  errorPanel.classList.add('hidden');
}

function showError(message) {
  errorText.textContent = message;
  errorPanel.classList.remove('hidden');
  resultPanel.classList.add('hidden');
}

function showResult(data) {
  resultText.textContent =
    `Сумма зарплаты: ${data.salary}. Отработано часов: ${data.hours}. ` +
    `Сверхурочные: ${data.overtimeHours}.`;
  resultPanel.classList.remove('hidden');
  errorPanel.classList.add('hidden');
}

function validateEmployeeId(value) {
  const normalizedValue = value.trim();

  if (normalizedValue === '') {
    return 'Введите ID сотрудника';
  }

  const employeeId = Number(normalizedValue);

  if (Number.isNaN(employeeId)) {
    return 'ID сотрудника должен быть числом';
  }

  if (employeeId < 0) {
    return 'ID сотрудника не может быть отрицательным';
  }

  if (!Number.isInteger(employeeId)) {
    return 'ID сотрудника должен быть целым числом';
  }

  return null;
}

async function fetchJson(url, options) {
  const response = await fetch(url, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Не удалось выполнить запрос');
  }

  return data;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  hideMessages();

  const employeeIdValue = employeeIdInput.value;
  const validationError = validateEmployeeId(employeeIdValue);

  if (validationError) {
    showError(validationError);
    return;
  }

  const employeeId = Number(employeeIdValue);

  try {
    const trackerData = await fetchJson(`/api/tracker/${employeeId}`);
    const salaryData = await fetchJson('/api/salary/calculate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        employeeId,
        hours: trackerData.hours
      })
    });

    showResult(salaryData);
  } catch (error) {
    showError(error.message);
  }
});
