const express = require('express');
const path = require('path');
const calculateSalary = require('./src/salaryCalculator');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;

const employeeHours = {
  1: 150,
  2: 160,
  3: 170,
  4: 745
};

app.get('/api/status', (req, res) => {
  res.status(200).json({
    status: 'online',
    timestamp: new Date()
  });
});

app.get('/api/tracker/:employeeId', (req, res) => {
  const { employeeId } = req.params;
  const hours = employeeHours[employeeId];

  if (hours === undefined) {
    return res.status(404).json({
      status: 'error',
      message: 'Сотрудник не найден'
    });
  }

  res.status(200).json({
    status: 'success',
    employeeId: Number(employeeId),
    hours
  });
});

app.post('/api/salary/calculate', (req, res) => {
  try {
    const { employeeId, hours } = req.body;

    const result = calculateSalary(hours);

    res.status(200).json({
      status: 'success',
      employeeId,
      ...result
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
  });
}

module.exports = app;
