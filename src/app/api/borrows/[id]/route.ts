import { type Document, ObjectId } from "mongodb"
import { auth } from "@/lib/auth"
import { type BorrowRecord } from "@/lib/borrows"
import { getDatabase } from "@/lib/mongodb"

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
    return Response.json({ error: "A valid borrow ID is required." }, { status: 400 })
  }

  const borrowId = new ObjectId(id)
  const db = await getDatabase()
  const borrows = db.collection<BorrowRecord>("borrows")
  const books = db.collection<Document>("books")
  const borrow = await borrows.findOne({
    _id: borrowId,
    userId: session.user.id,
    status: "active",
  })

  if (!borrow) {
    return Response.json(
      { error: "Active borrow record not found." },
      { status: 404 }
    )
  }

  const returnedAt = new Date()
  const returnUpdate = await borrows.updateOne(
    { _id: borrowId, userId: session.user.id, status: "active" },
    { $set: { status: "returned", returnedAt } }
  )

  if (returnUpdate.modifiedCount !== 1) {
    return Response.json(
      { error: "This book has already been returned." },
      { status: 409 }
    )
  }

  try {
    const copyUpdate = await books.updateOne(
      { _id: new ObjectId(borrow.bookId) },
      { $inc: { availableCopies: 1 } }
    )

    if (copyUpdate.matchedCount !== 1) {
      throw new Error("The associated book record could not be found.")
    }
  } catch (error) {
    await borrows.updateOne(
      { _id: borrowId, userId: session.user.id, status: "returned" },
      { $set: { status: "active", returnedAt: null } }
    )
    console.error("Failed to update copy count when returning book:", error)
    return Response.json(
      { error: "Unable to return this book right now. Please try again." },
      { status: 500 }
    )
  }

  return Response.json({ returned: true })
}
