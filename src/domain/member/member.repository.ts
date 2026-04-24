import { Member } from './member.entity';

export const IMemberRepository = Symbol('IMemberRepository');

export interface IMemberRepository {
  findAll(): Promise<Member[]>;
  findByCode(code: string): Promise<Member | null>;
  save(member: Member): Promise<Member>;
}
