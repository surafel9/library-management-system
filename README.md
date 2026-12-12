# Athenaeum — Library Management System

A full-stack library management system for browsing books, managing a reading list, submitting borrow requests with automatic overdue fine calculation, and booking study spaces with server-side conflict detection.

## Features

- **Book Catalog & Search**: Browse books, filter by genre, search by title/author, and view book details.
- **Authentication & Role-Based Access**: JWT-based registration and login (`/auth/register`, `/auth/login`) with `PATRON` and `LIBRARIAN` roles.
- **Reading List**: Persistent `localStorage` reading list (`ADD_BOOK`, `REMOVE_BOOK`, `CLEAR_LIST`, `MERGE_LIST` on login) with one-click borrow request submission.
- **Borrow Tracking & Fine Calculation**: Patrons request books (`POST /borrow-requests`); librarians approve, reject, or mark returns (`PATCH /borrow-requests/:id`) with automatic overdue fine calculation.
- **Space Booking**: Controlled booking form with server-side overlap detection (`ConflictException` on double-booking).
- **Librarian Admin Dashboard**: Protected `/admin` view for managing borrow requests and reviewing space bookings.

## Tech Stack

- **Backend**: NestJS, TypeScript, Prisma ORM, PostgreSQL, Passport JWT, Vitest
- **Frontend**: React, Vite, React Router, Context API + `useReducer`

## Live URLs

- **Frontend**: [https://library-management-syste.vercel.app/](https://library-management-syste.vercel.app/)
- **Backend API**: [https://library-management-system-rkxz.onrender.com](https://library-management-system-rkxz.onrender.com)

## Local Setup

### 1. Backend

```bash
npm install
cp .env.example .env # set DATABASE_URL and JWT_SECRET
npx prisma generate
npx prisma migrate deploy
npm run start:dev
```

### 2. Frontend

```bash
cd client
npm install
echo "VITE_API_URL=http://localhost:3000" > .env
npm run dev
```

### 3. Tests

```bash
npm test
```

## Screenshots

### Library Catalog
![Library Catalog](docs/screenshots/catalog.png)

### Sign In
![Sign In](docs/screenshots/login.png)

### Reading List
![Reading List](docs/screenshots/reading-list.png)
