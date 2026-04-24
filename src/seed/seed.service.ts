import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from '../domain/book/book.entity';
import { Member } from '../domain/member/member.entity';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(Book)
    private readonly bookRepo: Repository<Book>,
    @InjectRepository(Member)
    private readonly memberRepo: Repository<Member>,
  ) {}

  async onModuleInit() {
    await this.seedBooks();
    await this.seedMembers();
  }

  private async seedBooks() {
    const count = await this.bookRepo.count();
    if (count > 0) return;

    const books = [
      { code: 'JK-45', title: 'Harry Potter', author: 'J.K Rowling', stock: 1 },
      {
        code: 'SHR-1',
        title: 'A Study in Scarlet',
        author: 'Arthur Conan Doyle',
        stock: 1,
      },
      { code: 'TW-11', title: 'Twilight', author: 'Stephenie Meyer', stock: 1 },
      {
        code: 'HOB-83',
        title: 'The Hobbit, or There and Back Again',
        author: 'J.R.R. Tolkien',
        stock: 1,
      },
      {
        code: 'NRN-7',
        title: 'The Lion, the Witch and the Wardrobe',
        author: 'C.S. Lewis',
        stock: 1,
      },
    ];

    await this.bookRepo.save(books);
    console.log('Books seeded successfully');
  }

  private async seedMembers() {
    const count = await this.memberRepo.count();
    if (count > 0) return;

    const members = [
      { code: 'M001', name: 'Angga' },
      { code: 'M002', name: 'Ferry' },
      { code: 'M003', name: 'Putri' },
    ];

    await this.memberRepo.save(members);
    console.log('Members seeded successfully');
  }
}
