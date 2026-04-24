import { Injectable, Inject } from '@nestjs/common';
import { IMemberRepository } from '../../domain/member/member.repository';
import { IBorrowRecordRepository } from '../../domain/book/book.repository';
import { MemberResponseDto } from './dto/member-response.dto';

@Injectable()
export class MemberService {
  constructor(
    @Inject(IMemberRepository)
    private readonly memberRepo: IMemberRepository,
    @Inject(IBorrowRecordRepository)
    private readonly borrowRecordRepo: IBorrowRecordRepository,
  ) {}

  async findAll(): Promise<MemberResponseDto[]> {
    const members = await this.memberRepo.findAll();
    const results: MemberResponseDto[] = [];

    for (const member of members) {
      const borrowedCount = await this.borrowRecordRepo.countActiveByMember(
        member.id,
      );
      results.push({
        code: member.code,
        name: member.name,
        borrowedBookCount: borrowedCount,
        penaltyUntil: member.penaltyUntil,
      });
    }

    return results;
  }
}
