import { Test } from '@nestjs/testing';
import { BookService } from './book.service';
import { IBookRepository } from '../../domain/book/book.repository';
import { Book } from '../../domain/book/book.entity';

describe('BookService', () => {
  let service: BookService;
  let bookRepo: jest.Mocked<IBookRepository>;

  const mockBooks: Book[] = [
    {
      id: 1,
      code: 'JK-45',
      title: 'Harry Potter',
      author: 'J.K Rowling',
      stock: 1,
      borrowRecords: [],
    },
    {
      id: 2,
      code: 'SHR-1',
      title: 'A Study in Scarlet',
      author: 'Arthur Conan Doyle',
      stock: 2,
      borrowRecords: [],
    },
  ];

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        BookService,
        {
          provide: IBookRepository,
          useValue: {
            findAll: jest.fn().mockResolvedValue(mockBooks),
            findByCode: jest.fn(),
            save: jest.fn(),
            countActiveBorrows: jest.fn().mockResolvedValue(0),
          },
        },
      ],
    }).compile();

    service = module.get(BookService);
    bookRepo = module.get(IBookRepository);
  });

  it('should return all books with available stock', async () => {
    const result = await service.findAll();

    expect(result).toHaveLength(2);
    expect(result[0].code).toBe('JK-45');
    expect(result[0].stock).toBe(1);
    expect(result[0].availableStock).toBe(1);
  });

  it('should calculate available stock minus active borrows', async () => {
    bookRepo.countActiveBorrows.mockResolvedValueOnce(1);

    const result = await service.findAll();

    expect(result[0].availableStock).toBe(0);
    expect(result[1].availableStock).toBe(2);
  });
});
