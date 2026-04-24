import { Injectable, Inject, BadRequestException } from '@nestjs/common';
import {
  IBookRepository,
  IBorrowRecordRepository,
} from '../../domain/book/book.repository';
import { IMemberRepository } from '../../domain/member/member.repository';
import { BorrowRecord } from '../../domain/book/borrow-record.entity';
import { BorrowBookDto } from './dto/borrow-book.dto';
import { ReturnBookDto } from './dto/return-book.dto';

@Injectable()
export class BorrowService {
  constructor(
    @Inject(IBookRepository)
    private readonly bookRepo: IBookRepository,
    @Inject(IMemberRepository)
    private readonly memberRepo: IMemberRepository,
    @Inject(IBorrowRecordRepository)
    private readonly borrowRecordRepo: IBorrowRecordRepository,
  ) {}

  async borrow(dto: BorrowBookDto): Promise<{ message: string }> {
    const member = await this.memberRepo.findByCode(dto.memberCode);
    if (!member) {
      throw new BadRequestException('Member not found');
    }

    const book = await this.bookRepo.findByCode(dto.bookCode);
    if (!book) {
      throw new BadRequestException('Book not found');
    }

    if (member.penaltyUntil && new Date() < member.penaltyUntil) {
      throw new BadRequestException(
        'Member is currently penalized and cannot borrow books',
      );
    }

    const activeBorrows = await this.borrowRecordRepo.countActiveByMember(
      member.id,
    );
    if (activeBorrows >= 2) {
      throw new BadRequestException(
        'Member has already borrowed the maximum of 2 books',
      );
    }

    const activeBookBorrows = await this.bookRepo.countActiveBorrows(book.id);
    if (activeBookBorrows >= book.stock) {
      throw new BadRequestException('Book is not available for borrowing');
    }

    const record = new BorrowRecord();
    record.book = book;
    record.member = member;
    record.borrowedAt = new Date();
    record.returnedAt = null;

    await this.borrowRecordRepo.save(record);
    return { message: 'Book borrowed successfully' };
  }

  async returnBook(dto: ReturnBookDto): Promise<{ message: string }> {
    const member = await this.memberRepo.findByCode(dto.memberCode);
    if (!member) {
      throw new BadRequestException('Member not found');
    }

    const book = await this.bookRepo.findByCode(dto.bookCode);
    if (!book) {
      throw new BadRequestException('Book not found');
    }

    const record = await this.borrowRecordRepo.findActiveByMemberAndBook(
      member.id,
      book.id,
    );
    if (!record) {
      throw new BadRequestException(
        'No active borrow record found for this member and book',
      );
    }

    const now = new Date();
    record.returnedAt = now;
    await this.borrowRecordRepo.save(record);

    const borrowedDate = new Date(record.borrowedAt);
    const diffMs = now.getTime() - borrowedDate.getTime();
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    if (diffDays > 7) {
      const penaltyUntil = new Date(now);
      penaltyUntil.setDate(penaltyUntil.getDate() + 3);
      member.penaltyUntil = penaltyUntil;
      await this.memberRepo.save(member);
      return {
        message:
          'Book returned successfully. Member penalized for 3 days due to late return.',
      };
    }

    return { message: 'Book returned successfully' };
  }
}
