"use client"

import { useState, type FormEvent } from "react"
import Image from "next/image"
import Link from "next/link"
import { BookOpen, Plus } from "lucide-react"
import EmptyAccountState from "@/components/empty-account-state"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToastManager } from "@/components/ui/toast"
import { readJsonResponse } from "@/lib/api-response"
import { BOOKS_API_BASE_URL } from "@/lib/book-api"
import { getTokenFromClient } from "@/lib/get-token-client"
import type { Book } from "@/lib/books"

export type ManagedBook = Book & { id: string }

const categories = [
  "Fiction",
  "Non-Fiction",
  "Mystery",
  "Romance",
  "Fantasy",
  "Science Fiction",
  "Biography",
  "History",
  "Self-Help",
  "Children's",
]

const fieldClassName =
  "mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"

function EditBookDialog({
  book,
  onClose,
  onSaved,
}: {
  book: ManagedBook
  onClose: () => void
  onSaved: (book: ManagedBook) => void
}) {
  const [isSaving, setIsSaving] = useState(false)
  const toastManager = useToastManager()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSaving(true)

    const formData = new FormData(event.currentTarget)
    const updatedFields = {
      bookTitle: String(formData.get("bookTitle") ?? "").trim(),
      authorName: String(formData.get("authorName") ?? "").trim(),
      category: String(formData.get("category") ?? "").trim(),
      totalCopies: Number(formData.get("totalCopies")),
      bookImage: String(formData.get("bookImage") ?? "").trim(),
      description: String(formData.get("description") ?? "").trim(),
    }

    try {
      const token = await getTokenFromClient()
      const response = await fetch(
        `${BOOKS_API_BASE_URL}/api/books/${book.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updatedFields),
        }
      )
      await readJsonResponse(response)

      const previousTotalCopies = book.totalCopies ?? 0
      const previousAvailableCopies =
        book.availableCopies ?? previousTotalCopies
      const borrowedCopies = Math.max(
        0,
        previousTotalCopies - previousAvailableCopies
      )

      onSaved({
        ...book,
        ...updatedFields,
        availableCopies: updatedFields.totalCopies - borrowedCopies,
      })
      toastManager.add({
        type: "success",
        title: "Book updated",
        description: `"${updatedFields.bookTitle}" was updated successfully.`,
      })
      onClose()
    } catch (error) {
      toastManager.add({
        type: "error",
        title: "Unable to update book",
        description:
          error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const currentCategory = book.category || ""
  const currentTitle = book.bookTitle || book.title || ""
  const currentAuthor = book.authorName || book.author || ""
  const currentImage = book.bookImage || book.image || book.cover || ""

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="gap-5 border-0 p-5 sm:max-w-lg">
        <DialogHeader className="gap-1">
          <DialogTitle className="pr-7 text-lg font-bold text-slate-900">
            Edit book
          </DialogTitle>
          <DialogDescription>
            Update the book details and save your changes.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="max-h-[70vh] space-y-3 overflow-y-auto px-0.5">
          <label className="block text-sm font-medium text-slate-800">
            Book title
            <input
              name="bookTitle"
              defaultValue={currentTitle}
              required
              className={fieldClassName}
            />
          </label>

          <label className="block text-sm font-medium text-slate-800">
            Author
            <input
              name="authorName"
              defaultValue={currentAuthor}
              required
              className={fieldClassName}
            />
          </label>

          <label className="block text-sm font-medium text-slate-800">
            Category
            <select
              name="category"
              defaultValue={currentCategory}
              required
              className={fieldClassName}
            >
              <option value="" disabled>
                Select category
              </option>
              {currentCategory && !categories.includes(currentCategory) ? (
                <option value={currentCategory}>{currentCategory}</option>
              ) : null}
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium text-slate-800">
            Total copies
            <input
              name="totalCopies"
              type="number"
              min={1}
              step={1}
              defaultValue={book.totalCopies ?? 1}
              required
              className={fieldClassName}
            />
          </label>

          <label className="block text-sm font-medium text-slate-800">
            Book image URL
            <input
              name="bookImage"
              type="url"
              defaultValue={currentImage}
              className={fieldClassName}
            />
          </label>

          <label className="block text-sm font-medium text-slate-800">
            Description
            <textarea
              name="description"
              rows={4}
              defaultValue={book.description || ""}
              className={`${fieldClassName} h-auto py-2`}
            />
          </label>

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="h-10 rounded-lg bg-violet-700 px-4 text-sm font-semibold text-white hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default function MyBooksManager({
  initialBooks,
}: {
  initialBooks: ManagedBook[]
}) {
  const [books, setBooks] = useState(initialBooks)
  const [editingBook, setEditingBook] = useState<ManagedBook | null>(null)
  const [deletingBook, setDeletingBook] = useState<ManagedBook | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const toastManager = useToastManager()

  async function handleDelete() {
    if (!deletingBook) return
    setIsDeleting(true)

    try {
      const token = await getTokenFromClient()
      const response = await fetch(
        `${BOOKS_API_BASE_URL}/api/books/${deletingBook.id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      await readJsonResponse(response)

      setBooks((currentBooks) =>
        currentBooks.filter((book) => book.id !== deletingBook.id)
      )
      toastManager.add({
        type: "success",
        title: "Book deleted",
        description: `"${deletingBook.bookTitle || deletingBook.title || "Book"}" was removed from the library.`,
      })
      setDeletingBook(null)
    } catch (error) {
      toastManager.add({
        type: "error",
        title: "Unable to delete book",
        description:
          error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <main className="min-h-full flex-1 bg-white text-slate-900">
      <section className="mx-auto w-full max-w-[1300px] px-4 pb-10 sm:px-6">
        <header className="border-b border-black/8 bg-white px-4 py-8 text-center sm:px-8 sm:py-10">
          <h1 className="font-heading text-3xl font-bold text-slate-900">
            My Books
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Books you added to the library.
          </p>
        </header>

        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            {books.length} {books.length === 1 ? "book" : "books"} on your shelf
          </p>
          <Link
            href="/books/add"
            className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg bg-violet-700 px-3 text-sm font-semibold text-white transition-colors hover:bg-violet-600"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add Book
          </Link>
        </div>

        {books.length ? (
          <div className="mt-4 overflow-x-auto rounded-lg border border-black/8 bg-white shadow-sm">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead className="bg-slate-50 text-xs font-medium text-slate-600">
                <tr>
                  <th scope="col" className="px-3 py-3 sm:px-4">Book</th>
                  <th scope="col" className="px-3 py-3 sm:px-4">Category</th>
                  <th scope="col" className="px-3 py-3 sm:px-4">Copies</th>
                  <th scope="col" className="px-3 py-3 text-right sm:px-4">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {books.map((book) => {
                  const title = book.bookTitle || book.title || "Untitled book"
                  const author = book.authorName || book.author || "Unknown author"
                  const image = book.bookImage || book.image || book.cover

                  return (
                    <tr
                      key={book.id}
                      className="bg-white text-sm text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      <td className="px-3 py-2.5 sm:px-4">
                        <div className="flex items-center gap-3">
                          {image ? (
                            <Image
                              src={image}
                              alt=""
                              width={40}
                              height={54}
                              unoptimized
                              className="h-[54px] w-10 shrink-0 rounded object-cover"
                            />
                          ) : (
                            <div className="grid h-[54px] w-10 shrink-0 place-items-center rounded bg-violet-50 text-violet-700">
                              <BookOpen className="size-5" aria-hidden="true" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="truncate font-medium text-slate-900">
                              {title}
                            </p>
                            <p className="mt-1 truncate text-xs text-slate-500">
                              {author}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2.5 sm:px-4">
                        <span className="rounded-full bg-violet-50 px-2 py-1 text-xs text-violet-700">
                          {book.category || "Uncategorized"}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-slate-700 sm:px-4">
                        {book.totalCopies ?? "—"}
                      </td>
                      <td className="px-3 py-2.5 sm:px-4">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingBook(book)}
                            className="h-8 rounded-md border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-violet-50 hover:text-violet-700"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingBook(book)}
                            className="h-8 rounded-md border border-rose-200 bg-rose-50 px-3 text-xs font-medium text-rose-600 transition-colors hover:bg-rose-100"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mt-6 rounded-xl bg-white">
            <EmptyAccountState
              eyebrow="A shelf with room to grow"
              title="You haven’t added any books yet"
              description="Add a title to the library and it will appear here for you."
              actionLabel="Add a book"
              actionHref="/books/add"
            />
          </div>
        )}
      </section>

      {editingBook ? (
        <EditBookDialog
          key={editingBook.id}
          book={editingBook}
          onClose={() => setEditingBook(null)}
          onSaved={(updatedBook) =>
            setBooks((currentBooks) =>
              currentBooks.map((book) =>
                book.id === updatedBook.id ? updatedBook : book
              )
            )
          }
        />
      ) : null}

      <Dialog
        open={Boolean(deletingBook)}
        onOpenChange={(open) => !open && setDeletingBook(null)}
      >
        {deletingBook ? (
          <DialogContent className="gap-5 border-0 p-5 sm:max-w-md">
            <DialogHeader className="gap-1">
              <DialogTitle className="pr-7 text-lg font-bold text-slate-900">
                Delete this book?
              </DialogTitle>
              <DialogDescription>
                Are you sure you want to delete &quot;
                {deletingBook.bookTitle || deletingBook.title || "this book"}
                &quot;? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeletingBook(null)}
                className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="h-10 rounded-lg bg-rose-600 px-4 text-sm font-semibold text-white hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeleting ? "Deleting..." : "Delete book"}
              </button>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </main>
  )
}
