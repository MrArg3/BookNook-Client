import { type Document, ObjectId } from "mongodb"
import { auth } from "@/lib/auth"
import { type BorrowRecord } from "@/lib/borrows"
import { getDatabase } from "@/lib/mongodb"

const SEVEN_DAYS_IN_MS = 7 * 24 * 60 * 60 * 1000

export async function GET(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers })

  if (!session) {
    return Response.json({ error: "You must be logged in." }, { status: 401 })
  }

  const db = await getDatabase()
  const borrows = await db
    .collection<BorrowRecord>("borrows")
    .find({ userId: session.user.id, status: "active" })
    .sort({ borrowedAt: -1 })
    .toArray()

  return Response.json(
    borrows.map((borrow) => ({
      id: borrow._id.toString(),
      bookId: borrow.bookId,
      bookTitle: borrow.bookTitle,
      bookImage: borrow.bookImage ?? null,
      borrowedAt: borrow.borrowedAt.toISOString(),
      dueAt: borrow.dueAt.toISOString(),
    }))
  )
}

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers })

  if (!session) {
    return Response.json({ error: "You must be logged in." }, { status: 401 })
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 })
  }

  if (
    !payload ||
    typeof payload !== "object" ||
    !("bookId" in payload) ||
    typeof payload.bookId !== "string" ||
    !ObjectId.isValid(payload.bookId)
  ) {
    return Response.json({ error: "A valid book ID is required." }, { status: 400 })
  }

  const bookId = new ObjectId(payload.bookId)
  const db = await getDatabase()
  const books = db.collection<Document>("books")
  const borrows = db.collection<BorrowRecord>("borrows")

  try {
    await borrows.createIndex(
      { userId: 1, bookId: 1 },
      {
        unique: true,
        partialFilterExpression: { status: "active" },
        name: "unique_active_borrow_per_user_book",
      }
    )

    const alreadyBorrowed = await borrows.findOne({
      userId: session.user.id,
      bookId: bookId.toHexString(),
      status: "active",
    })

    if (alreadyBorrowed) {
      return Response.json(
        { error: "You already have this book borrowed." },
        { status: 409 }
      )
    }

    const book = await books.findOne({ _id: bookId })

    if (!book) {
      return Response.json({ error: "Book not found." }, { status: 404 })
    }

    if (typeof book.availableCopies !== "number") {
      const totalCopies = Number(book.totalCopies)
      if (!Number.isInteger(totalCopies) || totalCopies < 0) {
        return Response.json(
          { error: "This book does not have copy availability configured." },
          { status: 409 }
        )
      }

      await books.updateOne(
        { _id: bookId, availableCopies: { $exists: false } },
        { $set: { availableCopies: totalCopies } }
      )
    }

    const copyUpdate = await books.updateOne(
      { _id: bookId, availableCopies: { $gt: 0 } },
      { $inc: { availableCopies: -1 } }
    )

    if (copyUpdate.modifiedCount !== 1) {
      return Response.json(
        { error: "No copies of this book are currently available." },
        { status: 409 }
      )
    }

    const borrowedAt = new Date()
    const dueAt = new Date(borrowedAt.getTime() + SEVEN_DAYS_IN_MS)
    const borrowId = new ObjectId()

    try {
      await borrows.insertOne({
        _id: borrowId,
        userId: session.user.id,
        userName: session.user.name,
        userEmail: session.user.email,
        bookId: bookId.toHexString(),
        bookTitle: String(book.bookTitle || book.title || "Untitled book"),
        bookImage: book.bookImage || book.image || book.cover || undefined,
        borrowedAt,
        dueAt,
        status: "active",
        returnedAt: null,
      })
    } catch (error) {
      await books.updateOne({ _id: bookId }, { $inc: { availableCopies: 1 } })

      if (
        error &&
        typeof error === "object" &&
        "code" in error &&
        error.code === 11000
      ) {
        return Response.json(
          { error: "You already have this book borrowed." },
          { status: 409 }
        )
      }

      throw error
    }

    return Response.json(
      {
        id: borrowId.toHexString(),
        bookTitle: String(book.bookTitle || book.title || "Untitled book"),
        borrowedAt: borrowedAt.toISOString(),
        dueAt: dueAt.toISOString(),
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Failed to create book borrow:", error)
    return Response.json(
      { error: "Unable to borrow this book right now. Please try again." },
      { status: 500 }
    )
  }
}
