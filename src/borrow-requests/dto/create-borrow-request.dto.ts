import { IsInt, IsOptional, IsDateString } from 'class-validator';

export class CreateBorrowRequestDto {
  @IsInt()
  bookId: number;

  @IsDateString()
  @IsOptional()
  dueDate?: string;
}

