import { ObjectId, type Document } from "mongodb"
import { getDatabase } from "@/lib/mongodb"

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

export async function getActiveBorrows(userId: string) {
  const db = await getDatabase()

  return db
    .collection<BorrowRecord>("borrows")
    .find({ userId, status: "active" })
    .sort({ borrowedAt: -1 })
    .toArray()
}

export function isValidObjectId(id: string) {
  return ObjectId.isValid(id)
}

export function toObjectId(id: string) {
  return new ObjectId(id)
}
