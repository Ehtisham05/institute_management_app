export function formatCurrency(amount: number) {
  return `PKR ${amount.toLocaleString()}`;
}

export function calculateFeeBalance(due: number, paid: number) {
  return Math.max(due - paid, 0);
}

export function calculateAttendancePercentage(present: number, total: number) {
  if (!total) {
    return 0;
  }
  return Math.round((present / total) * 100);
}
