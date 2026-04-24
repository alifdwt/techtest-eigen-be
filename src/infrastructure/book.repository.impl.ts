import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Book } from '../domain/book/book.entity';
import { BorrowRecord } from '../domain/book/borrow-record.entity';
import {
  IBookRepository,
  IBorrowRecordRepository,
} from '../domain/book/book.repository';

@Injectable()
export class BookRepositoryImpl implements IBookRepository {
  constructor(
    @InjectRepository(Book)
    private readonly repo: Repository<Book>,
  ) {}

  findAll(): Promise<Book[]> {
    return this.repo.find();
  }

  findByCode(code: string): Promise<Book | null> {
    return this.repo.findOne({ where: { code } });
  }

  save(book: Book): Promise<Book> {
    return this.repo.save(book);
  }

  async countActiveBorrows(bookId: number): Promise<number> {
    return this.repo.manager.count(BorrowRecord, {
      where: { book: { id: bookId }, returnedAt: IsNull() },
    });
  }
}

@Injectable()
export class BorrowRecordRepositoryImpl implements IBorrowRecordRepository {
  constructor(
    @InjectRepository(BorrowRecord)
    private readonly repo: Repository<BorrowRecord>,
  ) {}

  findActiveByMemberAndBook(
    memberId: number,
    bookId: number,
  ): Promise<BorrowRecord | null> {
    return this.repo.findOne({
      where: {
        member: { id: memberId },
        book: { id: bookId },
        returnedAt: IsNull(),
      },
    });
  }

  async countActiveByMember(memberId: number): Promise<number> {
    return this.repo.count({
      where: { member: { id: memberId }, returnedAt: IsNull() },
    });
  }

  save(record: BorrowRecord): Promise<BorrowRecord> {
    return this.repo.save(record);
  }

  findActiveByBook(bookId: number): Promise<BorrowRecord[]> {
    return this.repo.find({
      where: { book: { id: bookId }, returnedAt: IsNull() },
    });
  }
}
