import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { headers } from "next/headers"
import EmptyAccountState from "@/components/empty-account-state"
import ReturnBookButton from "@/components/return-book-button"
import { auth } from "@/lib/auth"
import { getActiveBorrows } from "@/lib/borrows"
import { getTokenFromServer } from "@/lib/get-token-server"

export const metadata: Metadata = {
  title: "My Borrows — BookNook",
  description: "View your borrowed books on BookNook.",
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
})

export default async function MyBorrowsPage() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    return (
      <main className="flex flex-1 items-center justify-center bg-[#f7f7f8] px-4">
        <EmptyAccountState
          eyebrow="Your reading list"
          title="Log in to see your borrows"
          description="Sign in to keep track of the books you have borrowed."
          actionLabel="Log in"
          actionHref="/login"
        />
      </main>
    )
  }

  const token = await getTokenFromServer()
  if (!token) {
    throw new Error("Unable to retrieve an API token for your borrows.")
  }

  const borrows = await getActiveBorrows(token)

  if (borrows.length === 0) {
    return (
      <main className="flex flex-1 items-center justify-center bg-[#f7f7f8] px-4">
        <EmptyAccountState
          eyebrow="Your reading list"
          title="No borrowed books yet"
          description="Books you borrow will appear here so you can keep track of your reading."
          actionLabel="Browse books"
          actionHref="/books"
        />
      </main>
    )
  }

  return (
    <main className="flex-1 bg-[#f7f7f8] px-4 py-10 sm:px-6">
      <section className="mx-auto w-full max-w-[1100px]">
        <div className="mb-7 text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-violet-700 uppercase">
            Your reading list
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-slate-900">
            My Borrows
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Keep track of your borrowed books and their return dates.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-xs font-semibold tracking-wide text-slate-600 uppercase">
                <th scope="col" className="px-5 py-4">Book</th>
                <th scope="col" className="px-5 py-4">Title</th>
                <th scope="col" className="px-5 py-4">Borrow Date</th>
                <th scope="col" className="px-5 py-4">Return Date</th>
                <th scope="col" className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {borrows.map((borrow) => (
                <tr key={borrow.id} className="text-sm text-slate-700">
                  <td className="px-5 py-4">
                    <Link
                      href={`/books/${borrow.bookId}`}
                      aria-label={`View ${borrow.bookTitle}`}
                      className="block w-fit"
                    >
                      {borrow.bookImage ? (
                        <Image
                          src={borrow.bookImage}
                          alt=""
                          width={44}
                          height={58}
                          unoptimized
                          className="h-[58px] w-11 rounded-md object-cover"
                        />
                      ) : (
                        <div className="grid h-[58px] w-11 place-items-center rounded-md bg-violet-50 text-[10px] font-semibold text-violet-700">
                          Book
                        </div>
                      )}
                    </Link>
                  </td>
                  <td className="px-5 py-4">
                    <Link
                      href={`/books/${borrow.bookId}`}
                      className="font-semibold text-slate-900 transition-colors hover:text-violet-700"
                    >
                      {borrow.bookTitle}
                    </Link>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    {dateFormatter.format(new Date(borrow.borrowedAt))}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    {dateFormatter.format(new Date(borrow.dueAt))}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <ReturnBookButton
                      borrowId={borrow.id}
                      bookTitle={borrow.bookTitle}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}
