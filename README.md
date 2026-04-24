# Backend Test Case — Library Management System

API untuk sistem peminjaman buku perpustakaan.

## Tech Stack

- **NestJS** — Framework
- **TypeScript** — Language
- **SQLite + TypeORM** — Database & ORM
- **Swagger** — API Documentation
- **Jest** — Unit Testing

## Architecture

DDD (Domain-Driven Design):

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

## Project Setup

```bash
npm install
```

## Run

```bash
# development
npm run start

# watch mode
npm run start:dev
```

Swagger docs available at `http://localhost:3000/api`

## Run Tests

```bash
npm run test
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/books` | List semua buku + stok tersedia |
| GET | `/members` | List semua member + jumlah buku dipinjam |
| POST | `/borrows` | Pinjam buku (body: `{ memberCode, bookCode }`) |
| POST | `/borrows/return` | Kembalikan buku (body: `{ memberCode, bookCode }`) |

## Business Rules

- Member tidak boleh meminjam lebih dari 2 buku
- Buku yang sedang dipinjam tidak bisa dipinjam member lain
- Member yang sedang penalti tidak bisa meminjam
- Pengembalian lewat 7 hari → penalti 3 hari
- Stok tersedia = total stok - jumlah sedang dipinjam

## Algorithm Tasks

Folder `algorithm/` berisi 4 soal algoritma dengan TypeScript:

| # | Soal | File | Output |
|---|------|------|--------|
| 1 | Reverse alphabet (angka tetap di akhir) | `1-reverse-alphabet.ts` | `EIGEN1` |
| 2 | Cari kata terpanjang dari kalimat | `2-longest-word.ts` | `mengerjakan: 11 character` |
| 3 | Hitung kemunculan QUERY dalam INPUT | `3-count-query.ts` | `[1, 0, 2]` |
| 4 | Selisih jumlah diagonal matriks NxN | `4-diagonal-difference.ts` | `3` |

Jalankan dengan:

```bash
npx tsx algorithm/<file>
```
