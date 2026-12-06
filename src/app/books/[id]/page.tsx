import type { Metadata } from "next"
import Link from "next/link"
import { headers } from "next/headers"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { ArrowLeft, BookOpen, Mail, UserRound } from "lucide-react"
import BorrowBookDialog from "@/components/borrow-book-dialog"
import { getBooks, getBookId } from "@/lib/books"
import { auth } from "@/lib/auth"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"

export const metadata: Metadata = {
  title: "Book Details — BookNook",
  description: "View details about a book in the BookNook library.",
}

function DetailsSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <Skeleton className="aspect-[4/5] w-full rounded-2xl" />
      <div className="space-y-4">
        <Skeleton className="h-6 w-24 rounded-full" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="h-24 w-full" />
      </div>
    </div>
  )
}

async function BookDetails({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const requestHeaders = await headers()
  const [books, session] = await Promise.all([
    getBooks(),
    auth.api.getSession({ headers: requestHeaders }),
  ])
  const book = books.find((item) => getBookId(item) === id)

  if (!book) {
    notFound()
  }

  const title = book.bookTitle || book.title || "Untitled book"
  const author = book.authorName || book.author || "Unknown author"
  const category = book.category || "Uncategorized"
  const image = book.bookImage || book.image || book.cover
  const description = book.description
  const copiesLeft = book.availableCopies ?? book.totalCopies

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#efeaf8] shadow-sm ring-1 ring-black/5">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#f3effc] via-[#ebe3f8] to-[#ddd2f3] px-6 text-center">
            <div className="grid size-16 place-items-center rounded-2xl bg-white/80 text-violet-700 shadow-sm ring-1 ring-violet-900/5">
              <BookOpen className="size-8" strokeWidth={1.6} />
            </div>
            <p className="font-heading text-lg font-semibold text-[#4b3a78]">
              {title}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <Badge className="h-6 w-fit bg-violet-50 px-2.5 text-[11px] font-semibold tracking-wide text-violet-700 ring-1 ring-violet-200">
          {category}
        </Badge>

        <h1 className="mt-4 font-heading text-3xl leading-tight font-bold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>

        <p className="mt-3 flex items-center gap-2 text-sm text-slate-600">
          <UserRound
            className="size-4 shrink-0 text-violet-600"
            strokeWidth={1.75}
          />
          By {author}
        </p>

        <div aria-hidden="true" className="mt-4 h-px w-full bg-slate-200" />

        <p className="mt-4 text-sm leading-7 text-slate-600">
          {description || "No description has been added for this book yet."}
        </p>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-[#f7f5fc] p-4 ring-1 ring-violet-900/5">
            <dt className="text-[11px] font-semibold tracking-[0.14em] text-violet-600 uppercase">
              Added by
            </dt>
            <dd className="mt-1.5 flex items-center gap-2 text-sm text-slate-800">
              <UserRound className="size-4 text-violet-600" strokeWidth={1.75} />
              {book.userName || "Unknown reader"}
            </dd>
          </div>

          <div className="rounded-xl bg-[#f7f5fc] p-4 ring-1 ring-violet-900/5">
            <dt className="text-[11px] font-semibold tracking-[0.14em] text-violet-600 uppercase">
              Copies Left
            </dt>
            <dd className="mt-1.5 text-sm font-semibold text-slate-800">
              {copiesLeft ?? "Not specified"}
            </dd>
          </div>

          {book.userMail ? (
            <div className="rounded-xl bg-[#f7f5fc] p-4 ring-1 ring-violet-900/5">
              <dt className="text-[11px] font-semibold tracking-[0.14em] text-violet-600 uppercase">
                Contact
              </dt>
              <dd className="mt-1.5 flex items-center gap-2 text-sm text-slate-800">
                <Mail className="size-4 text-violet-600" strokeWidth={1.75} />
                <span className="truncate">{book.userMail}</span>
              </dd>
            </div>
          ) : null}
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/books"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#5B21F0] bg-white px-4 text-sm font-medium text-[#4c17d6] transition-colors hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
          >
            <ArrowLeft className="size-4" strokeWidth={2} />
            Back to all books
          </Link>
          {copiesLeft === 0 ? (
            <button
              type="button"
              disabled
              className="inline-flex h-10 cursor-not-allowed items-center justify-center rounded-lg bg-slate-300 px-4 text-sm font-semibold text-slate-600"
            >
              No Copies Available
            </button>
          ) : session ? (
            <BorrowBookDialog
              bookId={id}
              bookTitle={title}
              userName={session.user.name || session.user.email}
              userEmail={session.user.email}
            />
          ) : (
            <Link
              href="/login"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-[#5B21F0] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#4c17d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
            >
              Log in to Borrow
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default function BookDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  return (
    <main className="flex-1 bg-[#f7f7f8]">
      <div className="mx-auto w-full max-w-[1100px] px-4 py-8 sm:px-6 sm:py-10">
        <Link
          href="/books"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-violet-700"
        >
          <ArrowLeft className="size-4" strokeWidth={2} />
          Back to all books
        </Link>

        <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-8">
          <Suspense fallback={<DetailsSkeleton />}>
            <BookDetails params={params} />
          </Suspense>
        </div>
      </div>
    </main>
  )
}
