import { describe, expect, it } from 'vitest';
import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  it('returns 0 when returned on or before the due date', () => {
    const dueDate = new Date('2026-05-10T00:00:00Z');
    const onTimeReturn = new Date('2026-05-10T00:00:00Z');
    const earlyReturn = new Date('2026-05-08T00:00:00Z');

    expect(calculateFine(dueDate, onTimeReturn, 2)).toBe(0);
    expect(calculateFine(dueDate, earlyReturn, 2)).toBe(0);
  });

  it('computes the fine when returned late', () => {
    const dueDate = new Date('2026-05-10T00:00:00Z');
    const lateReturn = new Date('2026-05-13T00:00:00Z');

    expect(calculateFine(dueDate, lateReturn, 2)).toBe(6);
  });
});

