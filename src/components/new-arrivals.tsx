import Link from "next/link"
import { ArrowRight, LoaderCircle } from "lucide-react"
import BookCard from "@/components/book-card"
import { Button } from "@/components/ui/button"
import { getBookId, getLatestBooks } from "@/lib/books"

export function NewArrivalsLoading() {
  return (
    <section
      className="bg-white p-[5px]"
      aria-label="Loading new arrivals"
    >
      <div className="mx-auto w-full max-w-[1300px]">
        <div className="text-center">
          <p className="text-[12px] font-bold tracking-[0.18em] text-[#5B21F0] uppercase">
            Fresh from the shelves
          </p>
          <h2 className="mt-1 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
            New Arrivals
          </h2>
        </div>
        <p className="mt-4 text-center text-sm text-slate-600" role="status">
          Gathering the latest reads for you...
        </p>
        <span className="mx-auto mt-3 grid size-11 place-items-center rounded-2xl bg-violet-50 text-violet-700">
          <LoaderCircle className="size-6 animate-spin" aria-hidden="true" />
        </span>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5"
            >
              <div className="aspect-[4/5] animate-pulse bg-gradient-to-br from-violet-100 via-fuchsia-50 to-indigo-100" />
              <div className="space-y-3 p-4">
                <div className="h-5 w-3/4 animate-pulse rounded bg-violet-100" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-slate-100" />
                <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default async function NewArrivals() {
  const books = await getLatestBooks()

  if (books === null) {
    return <NewArrivalsLoading />
  }

  return (
    <section className="bg-white p-[5px]">
      <div className="mx-auto w-full max-w-[1300px]">
        <div className="text-center">
          <p className="text-[12px] font-bold tracking-[0.18em] text-[#5B21F0] uppercase">
            Fresh from the shelves
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
            New Arrivals
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-serif text-base leading-relaxed text-slate-600 sm:text-lg">
            Take a look at the latest books added to the collection.
          </p>
        </div>

        {books.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((book, index) => (
              <BookCard
                key={getBookId(book) || index}
                book={book}
                index={index}
              />
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-xl bg-[#f7f7f8] px-5 py-8 text-center text-sm text-slate-600">
            No books have been added yet.
          </p>
        )}

        <div className="mt-8 flex justify-center">
          <Button
            nativeButton={false}
            render={<Link href="/books" />}
            className="h-11 gap-2 rounded-lg bg-[#5B21F0] px-5 text-sm font-semibold text-white hover:bg-[#4c17d6]"
          >
            See All Books
            <ArrowRight className="size-4" strokeWidth={2} />
          </Button>
        </div>
      </div>
    </section>
  )
}
