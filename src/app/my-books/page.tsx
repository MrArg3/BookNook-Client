import type { Metadata } from "next"
import { headers } from "next/headers"
import EmptyAccountState from "@/components/empty-account-state"
import { auth } from "@/lib/auth"
import MyBooksManager, { type ManagedBook } from "@/components/my-books-manager"
import { getDatabase } from "@/lib/mongodb"
import { ObjectId, type Document } from "mongodb"

interface StoredBook extends Document {
  _id: ObjectId
  bookTitle?: string
  title?: string
  authorName?: string
  author?: string
  category?: string
  bookImage?: string
  image?: string
  cover?: string
  description?: string
  totalCopies?: number
  availableCopies?: number
}

export const metadata: Metadata = {
  title: "My Books — BookNook",
  description: "View the books you have added to the BookNook library.",
}

export default async function MyBooksPage() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    return (
      <main className="flex flex-1 items-center justify-center bg-[#f7f7f8] px-4">
        <EmptyAccountState
          eyebrow="Your personal shelf"
          title="Sign in to see your books"
          description="Log in to find books you have added to the BookNook library."
          actionLabel="Login"
          actionHref="/login"
        />
      </main>
    )
  }

  const db = await getDatabase()
  const storedBooks = await db
    .collection<StoredBook>("books")
    .find(
      { userMail: session.user.email },
      { collation: { locale: "en", strength: 2 } }
    )
    .sort({ _id: -1 })
    .toArray()
  const myBooks: ManagedBook[] = storedBooks.map((book) => ({
    id: book._id.toHexString(),
    bookTitle: book.bookTitle || book.title || "Untitled book",
    authorName: book.authorName || book.author || "Unknown author",
    category: book.category || "",
    bookImage: book.bookImage || book.image || book.cover || "",
    description: book.description || "",
    totalCopies: Number.isInteger(Number(book.totalCopies))
      ? Number(book.totalCopies)
      : undefined,
    availableCopies:
      typeof book.availableCopies === "number"
        ? book.availableCopies
        : undefined,
  }))

  return (
    <MyBooksManager initialBooks={myBooks} />
  )
}
