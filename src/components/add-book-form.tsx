"use client"

import { LockKeyhole, Mail, Plus, User } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import { useToastManager } from "@/components/ui/toast"
import { readJsonResponse } from "@/lib/api-response"

const labelClassName = "font-serif text-[14px] leading-normal font-medium"

const inputClassName =
  "h-8 rounded-lg font-serif text-[14px] focus-visible:border-[#4B21F0]/60 focus-visible:ring-[#4B21F0]/20"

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

type AddBookFormProps = {
  userName: string
  userEmail: string
}

export default function AddBookForm({ userName, userEmail }: AddBookFormProps) {
  const toastManager = useToastManager()
  const router = useRouter()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // Prevent the browser from reloading the page on submit
    event.preventDefault()

    const form = event.currentTarget
    // Collect the submitted field values
    const formData = new FormData(form)
    const bookTitle = String(formData.get("bookTitle") || "Your book")
    const bookData = {
      ...Object.fromEntries(formData.entries()),
      totalCopies: Number(formData.get("totalCopies")),
    }

    try {
      const res = await fetch("http://localhost:7000/api-books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookData),
      })

      const data = await readJsonResponse(res)
      console.log("Add book response:", data)
      console.log("Add book data form:", bookData)
      form.reset()
      toastManager.add({
        title: "Book added successfully",
        description: `${bookTitle} has been added to the library.`,
        type: "success",
      })
      router.refresh()
    } catch (error) {
      console.error("Failed to add book:", error)
    }

    // Next step: send bookData to your API route to save it in the database, e.g.
    // const res = await fetch("/api/books", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(bookData),
    // })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="bookTitle" className={labelClassName}>
            Book Title
          </Label>
          <Input
            id="bookTitle"
            name="bookTitle"
            type="text"
            placeholder="Enter book title..."
            className={inputClassName}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="authorName" className={labelClassName}>
            Author Name
          </Label>
          <Input
            id="authorName"
            name="authorName"
            type="text"
            placeholder="Enter author name..."
            className={inputClassName}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="category" className={labelClassName}>
            Category
          </Label>
          <NativeSelect
            id="category"
            name="category"
            className="w-full"
            defaultValue=""
          >
            <NativeSelectOption value="" disabled>
              Select category
            </NativeSelectOption>
            {categories.map((category) => (
              <NativeSelectOption key={category} value={category}>
                {category}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="totalCopies" className={labelClassName}>
            Total Copies
          </Label>
          <Input
            id="totalCopies"
            name="totalCopies"
            type="number"
            min={1}
            step={1}
            placeholder="Enter total copies..."
            required
            className={inputClassName}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="bookImage" className={labelClassName}>
          Book Image
        </Label>
        <Input
          id="bookImage"
          name="bookImage"
          type="url"
          placeholder="https://example.com/image.jpg"
          className={inputClassName}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="description" className={labelClassName}>
          Short Description
        </Label>
        <Textarea
          id="description"
          name="description"
          placeholder="Write a short description about the book..."
          className={`${inputClassName} min-h-[110px] px-2.5 py-2 leading-relaxed`}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="userName" className={labelClassName}>
            Name
          </Label>
          <div className="relative">
            <User
              className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-[#6b7280]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <Input
              id="userName"
              name="userName"
              type="text"
              defaultValue={userName}
              readOnly
              className={`${inputClassName} cursor-not-allowed bg-slate-50 pl-8 pr-8`}
            />
            <LockKeyhole
              className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="userMail" className={labelClassName}>
            Email
          </Label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-[#6d28d9]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <Input
              id="userMail"
              name="userMail"
              type="email"
              defaultValue={userEmail}
              readOnly
              className={`${inputClassName} cursor-not-allowed bg-slate-50 pl-8 pr-8`}
            />
            <LockKeyhole
              className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        className="h-9 w-full bg-[#4B21F0] px-4 text-[14px] text-white hover:bg-[#3f16dc]"
      >
        <Plus className="size-4" aria-hidden="true" />
        Add Book
      </Button>
    </form>
  )
}
