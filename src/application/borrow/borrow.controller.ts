import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { BorrowService } from './borrow.service';
import { BorrowBookDto } from './dto/borrow-book.dto';
import { ReturnBookDto } from './dto/return-book.dto';

@ApiTags('Borrows')
@Controller('borrows')
export class BorrowController {
  constructor(private readonly borrowService: BorrowService) {}

  @Post()
  @ApiOperation({ summary: 'Borrow a book' })
  async borrow(@Body() dto: BorrowBookDto): Promise<{ message: string }> {
    return this.borrowService.borrow(dto);
  }

  @Post('return')
  @ApiOperation({ summary: 'Return a borrowed book' })
  async returnBook(@Body() dto: ReturnBookDto): Promise<{ message: string }> {
    return this.borrowService.returnBook(dto);
  }
}
