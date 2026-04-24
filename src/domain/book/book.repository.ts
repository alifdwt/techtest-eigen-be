import { Book } from './book.entity';
import { BorrowRecord } from './borrow-record.entity';

export const IBookRepository = Symbol('IBookRepository');
export const IBorrowRecordRepository = Symbol('IBorrowRecordRepository');

export interface IBookRepository {
  findAll(): Promise<Book[]>;
  findByCode(code: string): Promise<Book | null>;
  save(book: Book): Promise<Book>;
  countActiveBorrows(bookId: number): Promise<number>;
}

export interface IBorrowRecordRepository {
  findActiveByMemberAndBook(
    memberId: number,
    bookId: number,
  ): Promise<BorrowRecord | null>;
  countActiveByMember(memberId: number): Promise<number>;
  save(record: BorrowRecord): Promise<BorrowRecord>;
  findActiveByBook(bookId: number): Promise<BorrowRecord[]>;
}
