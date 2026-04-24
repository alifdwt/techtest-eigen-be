import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Book } from './book.entity';
import { Member } from '../member/member.entity';

@Entity('borrow_records')
export class BorrowRecord {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Book, (book) => book.borrowRecords)
  book: Book;

  @ManyToOne(() => Member, (member) => member.borrowRecords)
  member: Member;

  @CreateDateColumn()
  borrowedAt: Date;

  @Column({ type: 'datetime', nullable: true })
  returnedAt: Date | null;
}
