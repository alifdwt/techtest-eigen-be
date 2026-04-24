import { Injectable, Inject } from '@nestjs/common';
import { IBookRepository } from '../../domain/book/book.repository';
import { BookResponseDto } from './dto/book-response.dto';

@Injectable()
export class BookService {
  constructor(
    @Inject(IBookRepository)
    private readonly bookRepo: IBookRepository,
  ) {}

  async findAll(): Promise<BookResponseDto[]> {
    const books = await this.bookRepo.findAll();
    const results: BookResponseDto[] = [];

    for (const book of books) {
      const activeBorrows = await this.bookRepo.countActiveBorrows(book.id);
      results.push({
        code: book.code,
        title: book.title,
        author: book.author,
        stock: book.stock,
        availableStock: book.stock - activeBorrows,
      });
    }

    return results;
  }
}
