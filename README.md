# 📚 BookNook — Online Book Library

**Discover, Borrow, and Manage Your Favorite Books.**

BookNook is a modern online book library platform where readers can explore a collection of books, discover new arrivals, and manage their reading journey. Registered users can add books, borrow available copies, track borrowed books, and manage their personal book collections through an intuitive interface.

## 🌐 Live Demo

- **Live Website:** https://book-nook-client-alpha.vercel.app/
- **Backend API:** https://booknook-backend-tan.vercel.app/

## ✨ Key Features

- **Explore Books:** Browse the complete book collection and discover the latest arrivals.
- **User Authentication:** Secure registration and login with email and password using Better Auth.
- **API Authorization:** Send signed Better Auth JWTs to protect book-management and borrow operations.
- **Password Recovery:** Reset forgotten passwords through email-based verification links.
- **Book Management:** Add new books to the library and manage your own book listings.
- **Book Details:** View detailed information about individual books.
- **Borrowing System:** Borrow available books for a seven-day period.
- **My Borrows:** Track borrowed books and return them directly from your personal dashboard.
- **Personal Profile:** View your account information and manage your library experience.
- **Responsive Design:** Enjoy a smooth browsing experience across different screen sizes.
- **Custom 404 Page:** Get a visually engaging animated error page when visiting unavailable routes.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Frontend framework and App Router |
| React | Component-based user interface |
| TypeScript | Type safety and maintainable code |
| Tailwind CSS | Responsive styling and UI design |
| Better Auth | User authentication and session management |
| MongoDB | Database for users, books, and borrow records |
| Express.js | Backend API development |
| Resend | Password reset email delivery |
| Vercel | Application deployment |

## 📂 Application Routes

| Route | Description |
|---|---|
| `/` | Homepage and latest arrivals |
| `/books` | Browse all available books |
| `/books/[id]` | View individual book details |
| `/books/add` | Add a new book (Authentication required) |
| `/my-books` | Manage your added books |
| `/my-borrows` | View and return borrowed books |
| `/profile` | View your account profile |
| `/login` | Sign in to your account |
| `/register` | Create a new account |
| `/forgot-password` | Request a password reset |
| `/reset-password` | Set a new password |

## 🚀 Getting Started

Follow these instructions to run BookNook locally.

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm
- MongoDB database
- BookNook backend API

### Installation

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd BookNook
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_BOOKS_API_URL=https://booknook-backend-tan.vercel.app
MONGODB_URI=your_mongodb_connection_string
BETTER_AUTH_SECRET=your_long_random_secret
BETTER_AUTH_URL=http://localhost:3000
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL="BookNook <no-reply@your-verified-domain.com>"
```

**5. Start the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## ⚙️ Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_BOOKS_API_URL` | Backend API base URL |
| `MONGODB_URI` | MongoDB connection string |
| `BETTER_AUTH_SECRET` | Secret key for Better Auth |
| `BETTER_AUTH_URL` | Application's base URL |
| `BETTER_AUTH_GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `BETTER_AUTH_GOOGLE_SECRET` | Google OAuth client secret (server-side only) |
| `RESEND_API_KEY` | Resend API key for email delivery |
| `RESEND_FROM_EMAIL` | Verified sender email address |

**Important:** Never expose secret keys or database credentials. Keep them in environment variables and never commit your `.env.local` file to GitHub.

For production deployment, configure the environment variables in your hosting provider and update `BETTER_AUTH_URL` to your deployed website URL.
Set the Google OAuth authorized redirect URI to `${BETTER_AUTH_URL}/api/auth/callback/google`.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript types |

## 🔒 Authentication & Security

- Authentication and session management powered by Better Auth.
- Better Auth issues signed JWTs for the Express API; the backend verifies them using the frontend JWKS endpoint.
- Book writes and borrow/return routes require a Bearer token; public book-list and book-detail routes do not.
- MongoDB-backed user and application data.
- Protected pages and user-specific book management.
- Email-based password recovery using Resend.
- Environment-based configuration for sensitive credentials.

## 👨‍💻 Developer

**BookNook** — An online library management platform built to make discovering, borrowing, and managing books easier.

---

<p align="center">
  Made with ❤️ and ☕
  <br />
  <strong>BookNook — Your Library, Anywhere.</strong>
</p>