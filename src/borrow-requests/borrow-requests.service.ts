import { Injectable, NotFoundException } from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import { calculateFine } from './fine-calculator.js';

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });
    if (!book) {
      throw new NotFoundException(`Book with id ${dto.bookId} not found`);
    }

    const defaultDue = new Date();
    defaultDue.setDate(defaultDue.getDate() + 14);

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : defaultDue,
      },
      include: {
        book: true,
      },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: { select: { id: true, email: true, role: true } },
        book: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByUser(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: { book: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    const existing = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });
    if (!existing) {
      throw new NotFoundException(`Borrow request with id ${id} not found`);
    }

    let returnDate = existing.returnDate;
    let fineAmount = existing.fineAmount;

    if (dto.status === BorrowStatus.RETURNED) {
      const effectiveReturn = dto.returnDate
        ? new Date(dto.returnDate)
        : new Date();
      returnDate = effectiveReturn;

      if (existing.dueDate) {
        fineAmount = calculateFine(
          existing.dueDate,
          effectiveReturn,
          dto.ratePerDay,
        );
      }
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        returnDate,
        fineAmount,
      },
      include: {
        user: { select: { id: true, email: true, role: true } },
        book: true,
      },
    });
  }
}

