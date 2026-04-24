import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { sqliteConfig } from './database/sqlite.config';
import { Book } from './domain/book/book.entity';
import { Member } from './domain/member/member.entity';
import { BorrowRecord } from './domain/book/borrow-record.entity';
import {
  BookRepositoryImpl,
  BorrowRecordRepositoryImpl,
} from './infrastructure/book.repository.impl';
import { MemberRepositoryImpl } from './infrastructure/member.repository.impl';
import {
  IBookRepository,
  IBorrowRecordRepository,
} from './domain/book/book.repository';
import { IMemberRepository } from './domain/member/member.repository';
import { BookService } from './application/book/book.service';
import { MemberService } from './application/member/member.service';
import { BorrowService } from './application/borrow/borrow.service';
import { BookController } from './application/book/book.controller';
import { MemberController } from './application/member/member.controller';
import { BorrowController } from './application/borrow/borrow.controller';
import { SeedService } from './seed/seed.service';

@Module({
  imports: [
    TypeOrmModule.forRoot(sqliteConfig),
    TypeOrmModule.forFeature([Book, Member, BorrowRecord]),
  ],
  controllers: [BookController, MemberController, BorrowController],
  providers: [
    { provide: IBookRepository, useClass: BookRepositoryImpl },
    { provide: IBorrowRecordRepository, useClass: BorrowRecordRepositoryImpl },
    { provide: IMemberRepository, useClass: MemberRepositoryImpl },
    BookService,
    MemberService,
    BorrowService,
    SeedService,
  ],
})
export class AppModule {}
