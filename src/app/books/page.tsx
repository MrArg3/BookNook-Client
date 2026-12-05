import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"
import { Plus } from "lucide-react"
import BookCard from "@/components/book-card"
import EmptyBooksIllustration from "@/components/empty-books-illustration"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { getBooks } from "@/lib/books"

export const metadata: Metadata = {
  title: "All Books — BookNook",
  description: "Browse all books available in the BookNook library.",
}

function BooksEmpty() {
  return (
    <div className="flex min-h-[520px] flex-col items-center justify-center px-4 py-14 text-center sm:py-20">
      <EmptyBooksIllustration className="w-full max-w-[420px]" />

      <p className="mt-8 text-xs font-semibold tracking-[0.28em] text-violet-600 uppercase">
        Nothing here yet
      </p>
      <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
        No books on the shelf
      </h2>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-600 sm:text-base">
        This collection is still waiting for its first story. Add a book and
        give readers something wonderful to discover.
      </p>

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <Button
          nativeButton={false}
          render={<Link href="/books/add" />}
          className="h-10 gap-2 rounded-lg bg-[#5B21F0] px-5 text-sm font-medium text-white hover:bg-[#4c17d6]"
        >
          <Plus className="size-4" strokeWidth={2} />
          Add your first book
        </Button>
        <Link
          href="/"
          className="text-sm font-medium text-slate-600 underline-offset-4 transition-colors hover:text-violet-700 hover:underline"
        >
          Back to home
        </Link>
      </div>
    </div>
  )
}

function BooksLoading() {
  return (
    <div className="grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5"
        >
          <Skeleton className="aspect-[4/5] w-full rounded-none" />
          <div className="space-y-3 p-4">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
      ))}
    </div>
  )
}

async function BooksGrid() {
  const books = await getBooks()

  if (books.length === 0) {
    return <BooksEmpty />
  }

  return (
    <>
      <div className="flex items-center justify-between pt-6">
        <p className="text-sm text-slate-500">
          <span className="font-semibold text-slate-900">{books.length}</span>{" "}
          {books.length === 1 ? "book" : "books"} on the shelf
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {books.map((book, index) => (
          <BookCard
            key={book._id || book.id || index}
            book={book}
            index={index}
          />
        ))}
      </div>
    </>
  )
}

export default function BooksPage() {
  return (
    <main className="flex-1 bg-[#f7f7f8]">
      <div className="mx-auto w-full max-w-[1300px] px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col gap-4 border-b border-black/8 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium tracking-wide text-violet-700 uppercase">
              The collection
            </p>
            <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              All Books
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Explore the shelves, find your next read, and keep track of the
              stories worth coming back to.
            </p>
          </div>

          <Button
            nativeButton={false}
            render={<Link href="/books/add" />}
            className="h-10 gap-2 self-start rounded-lg bg-[#5B21F0] px-4 text-sm font-medium text-white hover:bg-[#4c17d6] sm:self-auto"
          >
            <Plus className="size-4" strokeWidth={2} />
            Add a book
          </Button>
        </div>

        <Suspense fallback={<BooksLoading />}>
          <BooksGrid />
        </Suspense>
      </div>
    </main>
  )
}
