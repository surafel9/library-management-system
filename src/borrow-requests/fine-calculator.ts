const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay = 1.5,
): number {
  const dueMs = new Date(dueDate).getTime();
  const returnMs = new Date(returnDate).getTime();

  if (Number.isNaN(dueMs) || Number.isNaN(returnMs) || returnMs <= dueMs) {
    return 0;
  }

  const overdueDays = Math.ceil((returnMs - dueMs) / MS_PER_DAY);
  return Math.round(overdueDays * ratePerDay * 100) / 100;
}

