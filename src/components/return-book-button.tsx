"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useToastManager } from "@/components/ui/toast"
import { readJsonResponse } from "@/lib/api-response"

export default function ReturnBookButton({
  borrowId,
  bookTitle,
}: {
  borrowId: string
  bookTitle: string
}) {
  const [isReturning, setIsReturning] = useState(false)
  const router = useRouter()
  const toastManager = useToastManager()

  async function handleReturn() {
    setIsReturning(true)

    try {
      const response = await fetch(`/api/borrows/${borrowId}`, {
        method: "PATCH",
      })
      await readJsonResponse(response)
      toastManager.add({
        type: "success",
        title: "Book returned",
        description: `"${bookTitle}" has been returned.`,
      })
      router.refresh()
    } catch (error) {
      toastManager.add({
        type: "error",
        title: "Unable to return book",
        description:
          error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setIsReturning(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleReturn}
      disabled={isReturning}
      className="inline-flex h-8 items-center justify-center rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isReturning ? "Returning..." : "Return Book"}
    </button>
  )
}
