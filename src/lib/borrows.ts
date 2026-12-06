import { readJsonResponse } from "@/lib/api-response"
import { BOOKS_API_BASE_URL } from "@/lib/book-api"
import type { Document } from "mongodb"

export interface BorrowRecord extends Document {
  userId: string
  userName: string
  userEmail: string
  bookId: string
  bookTitle: string
  bookImage?: string
  borrowedAt: Date
  dueAt: Date
  status: "active" | "returned"
  returnedAt: Date | null
}

export type BorrowRecordDto = {
  id: string
  bookId: string
  bookTitle: string
  bookImage: string | null
  borrowedAt: string
  dueAt: string
}

function isBorrowRecord(value: unknown): value is BorrowRecordDto {
  if (!value || typeof value !== "object") return false

  const record = value as Record<string, unknown>
  return (
    typeof record.id === "string" &&
    typeof record.bookId === "string" &&
    typeof record.bookTitle === "string" &&
    (typeof record.bookImage === "string" || record.bookImage === null) &&
    typeof record.borrowedAt === "string" &&
    !Number.isNaN(Date.parse(record.borrowedAt)) &&
    typeof record.dueAt === "string" &&
    !Number.isNaN(Date.parse(record.dueAt))
  )
}

export async function getActiveBorrows(
  token: string
): Promise<BorrowRecordDto[]> {
  const response = await fetch(`${BOOKS_API_BASE_URL}/api/borrows`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  })
  const data = await readJsonResponse(response)

  if (!Array.isArray(data) || !data.every(isBorrowRecord)) {
    throw new Error("The borrows API returned an invalid response.")
  }

  return data
}
