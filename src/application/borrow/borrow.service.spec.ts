/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/unbound-method */
import { Test } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { BorrowService } from './borrow.service';
import {
  IBookRepository,
  IBorrowRecordRepository,
} from '../../domain/book/book.repository';
import { IMemberRepository } from '../../domain/member/member.repository';
import { Book } from '../../domain/book/book.entity';
import { Member } from '../../domain/member/member.entity';
import { BorrowRecord } from '../../domain/book/borrow-record.entity';

describe('BorrowService', () => {
  let service: BorrowService;
  let bookRepo: jest.Mocked<IBookRepository>;
  let memberRepo: jest.Mocked<IMemberRepository>;
  let borrowRecordRepo: jest.Mocked<IBorrowRecordRepository>;

  const mockBook: Book = {
    id: 1,
    code: 'JK-45',
    title: 'Harry Potter',
    author: 'J.K Rowling',
    stock: 1,
    borrowRecords: [],
  };

  const mockMember: Member = {
    id: 1,
    code: 'M001',
    name: 'Angga',
    penaltyUntil: null,
    borrowRecords: [],
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        BorrowService,
        {
          provide: IBookRepository,
          useValue: {
            findAll: jest.fn(),
            findByCode: jest.fn(),
            save: jest.fn(),
            countActiveBorrows: jest.fn().mockResolvedValue(0),
          },
        },
        {
          provide: IMemberRepository,
          useValue: {
            findAll: jest.fn(),
            findByCode: jest.fn(),
            save: jest.fn(),
          },
        },
        {
          provide: IBorrowRecordRepository,
          useValue: {
            findActiveByMemberAndBook: jest.fn().mockResolvedValue(null),
            countActiveByMember: jest.fn().mockResolvedValue(0),
            save: jest.fn(),
            findActiveByBook: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(BorrowService);
    bookRepo = module.get(IBookRepository);
    memberRepo = module.get(IMemberRepository);
    borrowRecordRepo = module.get(IBorrowRecordRepository);
  });

  describe('borrow', () => {
    it('should borrow a book successfully', async () => {
      memberRepo.findByCode.mockResolvedValue(mockMember);
      bookRepo.findByCode.mockResolvedValue(mockBook);
      borrowRecordRepo.countActiveByMember.mockResolvedValue(0);
      bookRepo.countActiveBorrows.mockResolvedValue(0);
      borrowRecordRepo.save.mockResolvedValue({} as BorrowRecord);

      const result = await service.borrow({
        memberCode: 'M001',
        bookCode: 'JK-45',
      });

      expect(result.message).toBe('Book borrowed successfully');
      expect(borrowRecordRepo.save).toHaveBeenCalled();
    });

    it('should reject if member not found', async () => {
      memberRepo.findByCode.mockResolvedValue(null);

      await expect(
        service.borrow({ memberCode: 'M999', bookCode: 'JK-45' }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should reject if book not found', async () => {
      memberRepo.findByCode.mockResolvedValue(mockMember);
      bookRepo.findByCode.mockResolvedValue(null);

      await expect(
        service.borrow({ memberCode: 'M001', bookCode: 'XX-00' }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should reject if member is penalized', async () => {
      const penalizedMember = {
        ...mockMember,
        penaltyUntil: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      };
      memberRepo.findByCode.mockResolvedValue(penalizedMember);
      bookRepo.findByCode.mockResolvedValue(mockBook);

      await expect(
        service.borrow({ memberCode: 'M001', bookCode: 'JK-45' }),
      ).rejects.toThrow(
        'Member is currently penalized and cannot borrow books',
      );
    });

    it('should reject if member already borrowed 2 books', async () => {
      memberRepo.findByCode.mockResolvedValue(mockMember);
      bookRepo.findByCode.mockResolvedValue(mockBook);
      borrowRecordRepo.countActiveByMember.mockResolvedValue(2);

      await expect(
        service.borrow({ memberCode: 'M001', bookCode: 'JK-45' }),
      ).rejects.toThrow('Member has already borrowed the maximum of 2 books');
    });

    it('should reject if book is not available', async () => {
      memberRepo.findByCode.mockResolvedValue(mockMember);
      bookRepo.findByCode.mockResolvedValue(mockBook);
      borrowRecordRepo.countActiveByMember.mockResolvedValue(0);
      bookRepo.countActiveBorrows.mockResolvedValue(1);

      await expect(
        service.borrow({ memberCode: 'M001', bookCode: 'JK-45' }),
      ).rejects.toThrow('Book is not available for borrowing');
    });
  });

  describe('returnBook', () => {
    it('should return a book successfully', async () => {
      const borrowedDate = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
      const record: BorrowRecord = {
        id: 1,
        book: mockBook,
        member: mockMember,
        borrowedAt: borrowedDate,
        returnedAt: null,
      };

      memberRepo.findByCode.mockResolvedValue(mockMember);
      bookRepo.findByCode.mockResolvedValue(mockBook);
      borrowRecordRepo.findActiveByMemberAndBook.mockResolvedValue(record);
      borrowRecordRepo.save.mockImplementation(async (r) => r);

      const result = await service.returnBook({
        memberCode: 'M001',
        bookCode: 'JK-45',
      });

      expect(result.message).toBe('Book returned successfully');
      expect(memberRepo.save).not.toHaveBeenCalled();
    });

    it('should penalize member if returned after 7 days', async () => {
      const borrowedDate = new Date(Date.now() - 8 * 24 * 60 * 60 * 1000);
      const record: BorrowRecord = {
        id: 1,
        book: mockBook,
        member: mockMember,
        borrowedAt: borrowedDate,
        returnedAt: null,
      };

      memberRepo.findByCode.mockResolvedValue(mockMember);
      bookRepo.findByCode.mockResolvedValue(mockBook);
      borrowRecordRepo.findActiveByMemberAndBook.mockResolvedValue(record);
      borrowRecordRepo.save.mockImplementation(async (r) => r);
      memberRepo.save.mockImplementation(async (m) => m);

      const result = await service.returnBook({
        memberCode: 'M001',
        bookCode: 'JK-45',
      });

      expect(result.message).toContain('penalized');
      expect(memberRepo.save).toHaveBeenCalled();
    });

    it('should reject if no active borrow found', async () => {
      memberRepo.findByCode.mockResolvedValue(mockMember);
      bookRepo.findByCode.mockResolvedValue(mockBook);
      borrowRecordRepo.findActiveByMemberAndBook.mockResolvedValue(null);

      await expect(
        service.returnBook({ memberCode: 'M001', bookCode: 'JK-45' }),
      ).rejects.toThrow('No active borrow record found');
    });
  });
});
