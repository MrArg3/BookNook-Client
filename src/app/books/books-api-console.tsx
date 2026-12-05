"use client"

import { useEffect } from "react"

type BooksApiResult =
  | { ok: true; data: unknown }
  | { ok: false; error: string; response: string }

export default function BooksApiConsole({
  result,
}: {
  result: BooksApiResult
}) {
  useEffect(() => {
    if (result.ok) {
      console.log("Fetched data from API:", result.data)
    } else {
      console.error("Books API request failed:", result)
    }
  }, [result])

  return null
}
