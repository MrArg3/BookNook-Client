"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { LockKeyhole, Mail, UserRound } from "lucide-react"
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

type BorrowBookDialogProps = {
  bookId: string
  bookTitle: string
  userName: string
  userEmail: string
}

const fieldClassName =
  "h-10 w-full rounded-lg border border-[#e2e4e9] bg-slate-50 px-9 pr-9 text-sm text-slate-700 outline-none"

export default function BorrowBookDialog({
  bookId,
  bookTitle,
  userName,
  userEmail,
}: BorrowBookDialogProps) {
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const toastManager = useToastManager()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setOpen(false)

    try {
      const token = await getTokenFromClient()
      const response = await fetch(`${BOOKS_API_BASE_URL}/api/borrows`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bookId }),
      })
      await readJsonResponse(response)

      toastManager.add({
        type: "success",
        title: "Book borrowed",
        description: `"${bookTitle}" is now in My Borrows. Return it within 7 days.`,
      })
      router.refresh()
    } catch (error) {
      toastManager.add({
        type: "error",
        title: "Unable to borrow book",
        description:
          error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-10 items-center justify-center rounded-lg bg-[#5B21F0] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#4c17d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
      >
        Borrow This Book
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="gap-5 border-0 p-5 sm:max-w-md">
          <DialogHeader className="gap-1">
            <DialogTitle className="pr-7 text-lg font-bold text-slate-900">
              Borrow &quot;{bookTitle}&quot;
            </DialogTitle>
            <DialogDescription>
              You can keep this book for 7 days.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="borrowerName"
                className="text-sm font-semibold text-slate-800"
              >
                User Name
              </label>
              <div className="relative">
                <UserRound
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-violet-600"
                  aria-hidden="true"
                />
                <input
                  id="borrowerName"
                  value={userName}
                  readOnly
                  className={fieldClassName}
                />
                <LockKeyhole
                  className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="borrowerEmail"
                className="text-sm font-semibold text-slate-800"
              >
                User Email
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-violet-600"
                  aria-hidden="true"
                />
                <input
                  id="borrowerEmail"
                  type="email"
                  value={userEmail}
                  readOnly
                  className={fieldClassName}
                />
                <LockKeyhole
                  className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-100 pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Borrowing..." : "Confirm Borrow"}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
