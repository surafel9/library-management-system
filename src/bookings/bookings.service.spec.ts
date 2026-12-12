import { ConflictException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { BookingsService } from './bookings.service.js';

describe('BookingsService', () => {
  it('throws ConflictException when an overlapping booking exists', async () => {
    const mockPrisma = {
      space: { findUnique: vi.fn().mockResolvedValue({ id: 1, name: 'Room A' }) },
      booking: {
        findFirst: vi.fn().mockResolvedValue({ id: 99 }),
        create: vi.fn(),
      },
    };

    const service = new BookingsService(mockPrisma as never);

    await expect(
      service.create(1, {
        spaceId: 1,
        date: '2026-06-01',
        startTime: '2026-06-01T10:00:00Z',
        endTime: '2026-06-01T12:00:00Z',
      }),
    ).rejects.toThrow(ConflictException);

    expect(mockPrisma.booking.create).not.toHaveBeenCalled();
  });

  it('creates a booking when no overlap exists', async () => {
    const created = { id: 1, spaceId: 1, userId: 1 };
    const mockPrisma = {
      space: { findUnique: vi.fn().mockResolvedValue({ id: 1, name: 'Room A' }) },
      booking: {
        findFirst: vi.fn().mockResolvedValue(null),
        create: vi.fn().mockResolvedValue(created),
      },
    };

    const service = new BookingsService(mockPrisma as never);

    const result = await service.create(1, {
      spaceId: 1,
      date: '2026-06-01',
      startTime: '2026-06-01T10:00:00Z',
      endTime: '2026-06-01T12:00:00Z',
    });

    expect(result).toEqual(created);
    expect(mockPrisma.booking.create).toHaveBeenCalledTimes(1);
  });
});

