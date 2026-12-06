# BookNook

BookNook is an online book-library app where registered users can explore book
listings, read book details, borrow available copies, and add books to the
library. Users can also manage their own books and keep track of borrowed
titles.

## Live links

- **Website:** [https://book-nook-client-alpha.vercel.app/](https://book-nook-client-alpha.vercel.app/)
- **Books API:** [https://booknook-backend-tan.vercel.app/](https://booknook-backend-tan.vercel.app/)

## Features

- Browse the library and see the latest arrivals.
- Register, sign in, and view your profile.
- Request a password reset by email.
- Add books to the library and manage your own listings.
- Borrow available books for seven days and return them from **My Borrows**.
- See a custom animated 404 page when a page cannot be found.

## Tech stack

- Next.js 16 App Router, React, and TypeScript
- Tailwind CSS
- Better Auth for email/password authentication
- MongoDB for account, book, and borrow data
- Express-based books API

## Getting started

### Prerequisites

- Node.js and npm
- A MongoDB database
- The BookNook backend API, if you are using a local or alternate deployment

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Create a `.env.local` file in the project root and set:

```dotenv
NEXT_PUBLIC_BOOKS_API_URL=https://booknook-backend-tan.vercel.app
MONGODB_URI=your_mongodb_connection_string
BETTER_AUTH_SECRET=your_long_random_secret
BETTER_AUTH_URL=http://localhost:3000
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL="BookNook <no-reply@your-verified-domain.com>"
```

- `NEXT_PUBLIC_BOOKS_API_URL` is the backend API origin. The app uses it for the
  books list, latest books, and adding books.
- `MONGODB_URI` and `BETTER_AUTH_SECRET` are required for authentication and
  MongoDB-backed features.
- `BETTER_AUTH_URL` should match the site origin. Use the deployed website URL
  in your production environment.
- `RESEND_API_KEY` and `RESEND_FROM_EMAIL` are required to deliver password
  reset emails. The sender address must be verified with Resend.

Keep secrets in environment configuration; do not commit them to the repository.

## Main pages

| Route | Description |
| --- | --- |
| `/` | Home page and new arrivals |
| `/books` | Browse the book collection |
| `/books/[id]` | Book details (sign-in required) |
| `/books/add` | Add a book (sign-in required) |
| `/my-books` | Manage books you added |
| `/my-borrows` | View and return borrowed books |
| `/profile` | View your account profile |
| `/login` | Sign in |
| `/register` | Create an account |
| `/forgot-password` | Request a password-reset email |
| `/reset-password` | Set a new password from a reset link |

## Useful commands

```bash
npm run dev       # Start the development server
npm run build     # Build for production
npm run start     # Start the production server
npm run lint      # Run ESLint
npx tsc --noEmit  # Check TypeScript types
```