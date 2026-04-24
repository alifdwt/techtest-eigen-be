import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Member } from '../domain/member/member.entity';
import { IMemberRepository } from '../domain/member/member.repository';

@Injectable()
export class MemberRepositoryImpl implements IMemberRepository {
  constructor(
    @InjectRepository(Member)
    private readonly repo: Repository<Member>,
  ) {}

  findAll(): Promise<Member[]> {
    return this.repo.find();
  }

  findByCode(code: string): Promise<Member | null> {
    return this.repo.findOne({ where: { code } });
  }

  save(member: Member): Promise<Member> {
    return this.repo.save(member);
  }
}
