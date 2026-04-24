# Backend Test Case - Worklog

## Project Overview

Library Management System API — sistem peminjaman buku perpustakaan.

## Tech Stack

| Technology | Purpose |
|---|---|
| NestJS | Framework |
| TypeScript | Language |
| SQLite + TypeORM | Database & ORM |
| Swagger | API Documentation |
| Jest | Unit Testing |

## Architecture Pattern

DDD (Domain-Driven Design) dengan struktur:

```
src/
├── domain/          → Entities & Repository interfaces
│   ├── book/
│   └── member/
├── application/     → Services, Controllers, DTOs
│   ├── book/
│   ├── member/
│   └── borrow/
├── infrastructure/  → Repository implementations (TypeORM)
├── database/        → SQLite config
└── seed/            → Mock data seeder
```

## Steps Taken

1. **Memahami task.md** — membaca dan memahami requirements, entities, use cases, dan mock data
2. **Memilih stack** — memutuskan NestJS + SQLite berdasarkan preferensi user
3. **Scaffold project** — `npx @nestjs/cli new` + install dependencies (`@nestjs/typeorm`, `typeorm`, `better-sqlite3`, `@nestjs/swagger`, `class-validator`, `class-transformer`)
4. **Membuat domain entities** — `Book`, `Member`, `BorrowRecord` dengan TypeORM decorators dan relations
5. **Membuat repository layer** — interfaces (`IBookRepository`, `IMemberRepository`, `IBorrowRecordRepository`) sebagai Symbols + TypeORM implementations
6. **Membuat application layer** — services (`BookService`, `MemberService`, `BorrowService`) dan controllers dengan DTOs
7. **Setup Swagger** — `DocumentBuilder` di `main.ts` dengan `ValidationPipe`
8. **Mock data seeding** — `SeedService` yang auto-insert 5 books & 3 members saat startup
9. **Menulis unit tests** — 13 test cases untuk BorrowService, BookService, MemberService
10. **Verifikasi** — type-check pass, 13 tests pass, API endpoints terverifikasi via curl
11. **Menambahkan .gitignore** — node_modules, dist, *.db, env, IDE, OS files
12. **Mengerjakan algorithm tasks** — 4 soal algoritma dengan TypeScript di folder `algorithm/`

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/books` | List semua buku + stok tersedia |
| GET | `/members` | List semua member + jumlah buku dipinjam |
| POST | `/borrows` | Pinjam buku (body: `{ memberCode, bookCode }`) |
| POST | `/borrows/return` | Kembalikan buku (body: `{ memberCode, bookCode }`) |

## Business Rules Implemented

- Member tidak boleh meminjam lebih dari 2 buku
- Buku yang sedang dipinjam tidak bisa dipinjam member lain
- Member yang sedang penalti tidak bisa meminjam
- Pengembalian lewat 7 hari → penalti 3 hari
- Stok tersedia = total stok - jumlah sedang dipinjam

## Verification Results

- `npx tsc --noEmit` — pass, no type errors
- `npm test` — 13/13 tests passed
- `GET /books` — returns 5 books with stock info
- `GET /members` — returns 3 members with borrow count
- `POST /borrows` — borrow berhasil, validasi max 2 & book availability berfungsi
- `POST /borrows/return` — return berhasil, penalti untuk keterlambatan berfungsi
- Swagger UI available at `/api`

## Algorithm Tasks

Dikerjakan menggunakan TypeScript dalam folder `algorithm/`.

| # | Soal | File | Output |
|---|------|------|--------|
| 1 | Reverse alphabet (angka tetap di akhir) | `1-reverse-alphabet.ts` | `EIGEN1` |
| 2 | Cari kata terpanjang dari kalimat | `2-longest-word.ts` | `mengerjakan: 11 character` |
| 3 | Hitung kemunculan QUERY dalam INPUT | `3-count-query.ts` | `[1, 0, 2]` |
| 4 | Selisih jumlah diagonal matriks NxN | `4-diagonal-difference.ts` | `3` |

Semua output telah diverifikasi menggunakan `npx tsx`.
