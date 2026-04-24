import { ApiProperty } from '@nestjs/swagger';

export class MemberResponseDto {
  @ApiProperty()
  code: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  borrowedBookCount: number;

  @ApiProperty({ nullable: true })
  penaltyUntil: Date | null;
}
