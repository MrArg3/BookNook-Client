export const BOOKS_API_BASE_URL =
  (process.env.NEXT_PUBLIC_BOOKS_API_URL ||
    "https://booknook-backend-tan.vercel.app/").replace(/\/+$/, "")
