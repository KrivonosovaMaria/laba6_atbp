const calculateSalary = require('../src/salaryCalculator');

describe('calculateSalary', () => {
  test('correctly calculates salary for hours < 160', () => {
    const result = calculateSalary(150);

    expect(result).toEqual({
      hours: 150,
      rate: 10,
      overtimeHours: 0,
      salary: 1500
    });
  });

  test('correctly calculates salary for hours = 160', () => {
    const result = calculateSalary(160);

    expect(result).toEqual({
      hours: 160,
      rate: 10,
      overtimeHours: 0,
      salary: 1600
    });
  });

  test('correctly calculates salary for hours > 160 with overtime', () => {
    const result = calculateSalary(170);

    expect(result).toEqual({
      hours: 170,
      rate: 10,
      overtimeHours: 10,
      salary: 1750
    });
  });

  test('correctly calculates salary for hours = 0', () => {
    const result = calculateSalary(0);

    expect(result).toEqual({
      hours: 0,
      rate: 10,
      overtimeHours: 0,
      salary: 0
    });
  });

  test('throws for negative hours', () => {
    expect(() => calculateSalary(-1)).toThrow('Часы не могут быть отрицательными');
  });

  test('throws for non-numeric value', () => {
    expect(() => calculateSalary('100')).toThrow('Некорректное количество часов');
  });

  test('throws for NaN', () => {
    expect(() => calculateSalary(Number.NaN)).toThrow('Некорректное количество часов');
  });

  test('throws when hours exceed 744', () => {
    expect(() => calculateSalary(745)).toThrow('Количество часов не может превышать 744');
  });
});
