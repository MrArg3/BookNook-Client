import { type Document, ObjectId } from "mongodb"
import { auth } from "@/lib/auth"
import { getDatabase } from "@/lib/mongodb"

type StoredBook = Document & {
  _id: ObjectId
  totalCopies?: number
  availableCopies?: number
}

const ownerCollation = { locale: "en", strength: 2 } as const

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({ headers: request.headers })

  if (!session) {
    return Response.json({ error: "You must be logged in." }, { status: 401 })
  }

  const { id } = await params
  if (!ObjectId.isValid(id)) {
    return Response.json({ error: "A valid book ID is required." }, { status: 400 })
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 })
  }

  if (!payload || typeof payload !== "object") {
    return Response.json({ error: "Book details are required." }, { status: 400 })
  }

  const values = payload as Record<string, unknown>
  const bookTitle =
    typeof values.bookTitle === "string" ? values.bookTitle.trim() : ""
  const authorName =
    typeof values.authorName === "string" ? values.authorName.trim() : ""
  const category =
    typeof values.category === "string" ? values.category.trim() : ""
  const description =
    typeof values.description === "string" ? values.description.trim() : ""
  const bookImage =
    typeof values.bookImage === "string" ? values.bookImage.trim() : ""
  const totalCopies = Number(values.totalCopies)

  if (
    !bookTitle ||
    !authorName ||
    !category ||
    !Number.isInteger(totalCopies) ||
    totalCopies < 1
  ) {
    return Response.json(
      { error: "Enter a title, author, category, and valid copy count." },
      { status: 400 }
    )
  }

  if (bookImage) {
    try {
      const imageUrl = new URL(bookImage)
      if (imageUrl.protocol !== "http:" && imageUrl.protocol !== "https:") {
        throw new Error("Unsupported image URL protocol.")
      }
    } catch {
      return Response.json(
        { error: "Enter a valid HTTP or HTTPS image URL." },
        { status: 400 }
      )
    }
  }

  const db = await getDatabase()
  const books = db.collection<StoredBook>("books")
  const bookId = new ObjectId(id)
  const ownerFilter = { _id: bookId, userMail: session.user.email }
  const book = await books.findOne(ownerFilter, { collation: ownerCollation })

  if (!book) {
    return Response.json({ error: "Book not found." }, { status: 404 })
  }

  const currentTotalCopies = Number(book.totalCopies)
  if (!Number.isInteger(currentTotalCopies) || currentTotalCopies < 1) {
    return Response.json(
      { error: "This book has invalid copy information and cannot be updated." },
      { status: 409 }
    )
  }

  if (
    book.availableCopies !== undefined &&
    (typeof book.availableCopies !== "number" ||
      !Number.isInteger(book.availableCopies) ||
      book.availableCopies < 0 ||
      book.availableCopies > currentTotalCopies)
  ) {
    return Response.json(
      { error: "This book has invalid availability information." },
      { status: 409 }
    )
  }

  const currentAvailableCopies =
    typeof book.availableCopies === "number"
      ? book.availableCopies
      : currentTotalCopies
  const borrowedCopies = currentTotalCopies - currentAvailableCopies

  if (totalCopies < borrowedCopies) {
    return Response.json(
      {
        error: `At least ${borrowedCopies} copies are currently borrowed; total copies cannot be lower.`,
      },
      { status: 409 }
    )
  }

  const availabilityFilter =
    book.availableCopies === undefined
      ? { availableCopies: { $exists: false } }
      : { availableCopies: book.availableCopies }

  const updateResult = await books.updateOne(
    {
      ...ownerFilter,
      totalCopies: book.totalCopies,
      ...availabilityFilter,
    },
    {
      $set: {
        bookTitle,
        authorName,
        category,
        description,
        bookImage,
        totalCopies,
        availableCopies: totalCopies - borrowedCopies,
      },
    },
    { collation: ownerCollation }
  )

  if (updateResult.matchedCount !== 1) {
    return Response.json(
      { error: "This book changed while you were editing. Refresh and try again." },
      { status: 409 }
    )
  }

  return Response.json({ updated: true })
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({ headers: request.headers })

  if (!session) {
    return Response.json({ error: "You must be logged in." }, { status: 401 })
  }

  const { id } = await params
  if (!ObjectId.isValid(id)) {
    return Response.json({ error: "A valid book ID is required." }, { status: 400 })
  }

  const db = await getDatabase()
  const books = db.collection<StoredBook>("books")
  const bookId = new ObjectId(id)
  const ownerFilter = { _id: bookId, userMail: session.user.email }
  const book = await books.findOne(ownerFilter, { collation: ownerCollation })

  if (!book) {
    return Response.json({ error: "Book not found." }, { status: 404 })
  }

  const totalCopies = Number(book.totalCopies)
  const availableCopies =
    typeof book.availableCopies === "number"
      ? book.availableCopies
      : totalCopies

  if (
    !Number.isInteger(totalCopies) ||
    !Number.isInteger(availableCopies) ||
    totalCopies < 1 ||
    availableCopies < totalCopies ||
    availableCopies > totalCopies
  ) {
    return Response.json(
      { error: "This book cannot be deleted while copies are borrowed." },
      { status: 409 }
    )
  }

  const availabilityFilter =
    book.availableCopies === undefined
      ? { availableCopies: { $exists: false } }
      : { availableCopies: book.availableCopies }
  const result = await books.deleteOne(
    {
      ...ownerFilter,
      totalCopies: book.totalCopies,
      ...availabilityFilter,
    },
    { collation: ownerCollation }
  )

  if (result.deletedCount !== 1) {
    return Response.json(
      { error: "This book changed while you were deleting it. Refresh and try again." },
      { status: 409 }
    )
  }

  return Response.json({ deleted: true })
}
