import { calculateAttendancePercentage, calculateFeeBalance } from './formatters';

describe('formatters', () => {
  it('calculates attendance percentage', () => {
    expect(calculateAttendancePercentage(18, 20)).toBe(90);
    expect(calculateAttendancePercentage(0, 0)).toBe(0);
  });

  it('calculates fee balance safely', () => {
    expect(calculateFeeBalance(5000, 2500)).toBe(2500);
    expect(calculateFeeBalance(5000, 6500)).toBe(0);
  });
});
