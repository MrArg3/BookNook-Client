import type { Metadata } from "next"
import { Card } from "@/components/ui/card"
import AddBookForm from "@/components/add-book-form"
import AddBookIllustration from "@/components/add-book-illustration"

export const metadata: Metadata = {
  title: "Add Book — BookNook",
  description: "Add a new book to the BookNook library.",
}

export default async function AddBookPage() {

  return (
    <main className="flex-1 bg-[#f7f7f8] px-4 py-6 sm:px-6">
      <Card className="mx-auto w-full max-w-[800px] rounded-2xl p-5 sm:p-6">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <div className="overflow-hidden rounded-xl">
            <AddBookIllustration className="block w-full" />
          </div>

          <AddBookForm />
        </div>
      </Card>
    </main>
  )
}
