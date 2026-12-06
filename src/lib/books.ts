import { connection } from "next/server"
import { readJsonResponse } from "@/lib/api-response"
import { BOOKS_API_BASE_URL } from "@/lib/book-api"

export type Book = {
  _id?: string
  id?: string
  bookTitle?: string
  title?: string
  authorName?: string
  author?: string
  category?: string
  bookImage?: string
  image?: string
  cover?: string
  description?: string
  userName?: string
  userMail?: string
  totalCopies?: number
  availableCopies?: number
}

const BOOKS_API_URL = `${BOOKS_API_BASE_URL}/api/books`
const LATEST_BOOKS_API_URL = `${BOOKS_API_BASE_URL}/api/books/latest`

function parseBooks(data: unknown): Book[] {
  if (Array.isArray(data)) return data as Book[]

  if (data && typeof data === "object") {
    const payload = data as { books?: unknown; data?: unknown }
    if (Array.isArray(payload.books)) return payload.books as Book[]
    if (Array.isArray(payload.data)) return payload.data as Book[]
  }

  return []
}

export async function getBooks(): Promise<Book[]> {
  // The list is fetched fresh for every request, so wait for the request
  // instead of trying to fetch while the page is being prerendered.
  await connection()

  try {
    const res = await fetch(BOOKS_API_URL, { cache: "no-store" })
    const data = await readJsonResponse(res)
    console.log("Fetched data from API:", data)

    return parseBooks(data)
  } catch (error) {
    console.error("Failed to fetch books:", error)
    return []
  }
}

export async function getLatestBooks(): Promise<Book[] | null> {
  await connection()

  try {
    const res = await fetch(LATEST_BOOKS_API_URL, { cache: "no-store" })
    const data = await readJsonResponse(res)
    return parseBooks(data)
  } catch (error) {
    console.error("Failed to fetch latest books:", error)
    return null
  }
}

export function getBookId(book: Book): string | undefined {
  return book._id || book.id
}
