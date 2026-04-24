import { Test } from '@nestjs/testing';
import { MemberService } from './member.service';
import { IMemberRepository } from '../../domain/member/member.repository';
import { IBorrowRecordRepository } from '../../domain/book/book.repository';
import { Member } from '../../domain/member/member.entity';

describe('MemberService', () => {
  let service: MemberService;

  let borrowRecordRepo: jest.Mocked<IBorrowRecordRepository>;

  const mockMembers: Member[] = [
    {
      id: 1,
      code: 'M001',
      name: 'Angga',
      penaltyUntil: null,
      borrowRecords: [],
    },
    {
      id: 2,
      code: 'M002',
      name: 'Ferry',
      penaltyUntil: null,
      borrowRecords: [],
    },
  ];

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        MemberService,
        {
          provide: IMemberRepository,
          useValue: {
            findAll: jest.fn().mockResolvedValue(mockMembers),
            findByCode: jest.fn(),
            save: jest.fn(),
          },
        },
        {
          provide: IBorrowRecordRepository,
          useValue: {
            countActiveByMember: jest.fn().mockResolvedValue(0),
            findActiveByMemberAndBook: jest.fn(),
            save: jest.fn(),
            findActiveByBook: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(MemberService);

    borrowRecordRepo = module.get(IBorrowRecordRepository);
  });

  it('should return all members with borrowed count', async () => {
    const result = await service.findAll();

    expect(result).toHaveLength(2);
    expect(result[0].code).toBe('M001');
    expect(result[0].borrowedBookCount).toBe(0);
  });

  it('should show correct borrowed book count', async () => {
    borrowRecordRepo.countActiveByMember
      .mockResolvedValueOnce(2)
      .mockResolvedValueOnce(1);

    const result = await service.findAll();

    expect(result[0].borrowedBookCount).toBe(2);
    expect(result[1].borrowedBookCount).toBe(1);
  });
});
