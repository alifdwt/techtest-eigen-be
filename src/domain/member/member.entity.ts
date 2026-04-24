import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { BorrowRecord } from '../book/borrow-record.entity';

@Entity('members')
export class Member {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  code: string;

  @Column()
  name: string;

  @Column({ type: 'datetime', nullable: true })
  penaltyUntil: Date | null;

  @OneToMany(() => BorrowRecord, (record) => record.member)
  borrowRecords: BorrowRecord[];
}
