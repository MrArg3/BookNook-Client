import type { Metadata } from "next"
import { headers } from "next/headers"
import BookCard from "@/components/book-card"
import EmptyAccountState from "@/components/empty-account-state"
import { auth } from "@/lib/auth"
import { getBookId, getBooks } from "@/lib/books"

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

  const allBooks = await getBooks()
  const myBooks = allBooks.filter(
    (book) =>
      book.userMail?.trim().toLowerCase() === session.user.email.toLowerCase()
  )

  return (
    <main className="flex-1 bg-[#f7f7f8]">
      <div className="mx-auto w-full max-w-[1300px] px-4 py-8 sm:px-6 sm:py-10">
        <div className="border-b border-black/8 pb-6">
          <p className="text-sm font-medium tracking-wide text-violet-700 uppercase">
            Your personal shelf
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            My Books
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
            Books you have added to the BookNook library.
          </p>
        </div>

        {myBooks.length > 0 ? (
          <>
            <p className="pt-6 text-sm text-slate-600">
              <span className="font-semibold text-slate-900">
                {myBooks.length}
              </span>{" "}
              {myBooks.length === 1 ? "book" : "books"} on your shelf
            </p>
            <div className="grid grid-cols-1 gap-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
              {myBooks.map((book, index) => (
                <BookCard
                  key={getBookId(book) || index}
                  book={book}
                  index={index}
                />
              ))}
            </div>
          </>
        ) : (
          <EmptyAccountState
            eyebrow="A shelf with room to grow"
            title="You haven’t added any books yet"
            description="Add a title to the library and it will appear here for you."
            actionLabel="Add a book"
            actionHref="/books/add"
          />
        )}
      </div>
    </main>
  )
}
