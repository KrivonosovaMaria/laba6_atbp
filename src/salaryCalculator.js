function calculateSalary(hours, rate = 10) {
  if (typeof hours !== 'number' || Number.isNaN(hours)) {
    throw new Error('Некорректное количество часов');
  }

  if (hours < 0) {
    throw new Error('Часы не могут быть отрицательными');
  }

  if (hours > 744) {
    throw new Error('Количество часов не может превышать 744');
  }

  let salary = 0;
  let overtimeHours = 0;

  if (hours <= 160) {
    salary = hours * rate;
  } else {
    overtimeHours = hours - 160;
    salary = 160 * rate + overtimeHours * rate * 1.5;
  }

  return {
    hours,
    rate,
    overtimeHours,
    salary
  };
}

module.exports = calculateSalary;
