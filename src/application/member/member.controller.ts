import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { MemberService } from './member.service';
import { MemberResponseDto } from './dto/member-response.dto';

@ApiTags('Members')
@Controller('members')
export class MemberController {
  constructor(private readonly memberService: MemberService) {}

  @Get()
  @ApiOperation({ summary: 'Get all members with borrowed book count' })
  async findAll(): Promise<MemberResponseDto[]> {
    return this.memberService.findAll();
  }
}
