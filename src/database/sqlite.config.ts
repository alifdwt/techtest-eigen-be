import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Book } from '../domain/book/book.entity';
import { Member } from '../domain/member/member.entity';
import { BorrowRecord } from '../domain/book/borrow-record.entity';

export const sqliteConfig: TypeOrmModuleOptions = {
  type: 'better-sqlite3',
  database: 'library.db',
  entities: [Book, Member, BorrowRecord],
  synchronize: true,
};
