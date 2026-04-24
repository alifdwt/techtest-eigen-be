import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { BookService } from './book.service';
import { BookResponseDto } from './dto/book-response.dto';

@ApiTags('Books')
@Controller('books')
export class BookController {
  constructor(private readonly bookService: BookService) {}

  @Get()
  @ApiOperation({ summary: 'Get all books with available stock' })
  async findAll(): Promise<BookResponseDto[]> {
    return this.bookService.findAll();
  }
}
