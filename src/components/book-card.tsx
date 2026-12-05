import Link from "next/link"
import { ArrowRight, ArrowUpRight, BookOpen, UserRound } from "lucide-react"
import { getBookId, type Book } from "@/lib/books"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

type BookCardProps = {
  book: Book
  index?: number
}

export default function BookCard({ book, index = 0 }: BookCardProps) {
  const title = book.bookTitle || book.title || "Untitled book"
  const author = book.authorName || book.author || "Unknown author"
  const category = book.category || "Uncategorized"
  const image = book.bookImage || book.image || book.cover
  const description = book.description
  const id = getBookId(book)
  const detailsHref = id ? `/books/${id}` : "/books"

  return (
    <div
      className="book-card-in group relative"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      {/* soft glow that appears on hover */}
      <div
        aria-hidden="true"
        className="absolute -inset-1 rounded-[22px] bg-gradient-to-br from-violet-500/70 via-fuchsia-400/50 to-indigo-500/70 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-70"
      />

      <Card className="relative gap-0 overflow-hidden rounded-2xl border-0 bg-white py-0 shadow-sm ring-1 ring-black/5 transition-[transform,box-shadow] duration-500 ease-out group-hover:-translate-y-2 group-hover:shadow-[0_26px_50px_-20px_rgba(76,23,214,0.55)]">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#efeaf8]">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#f3effc] via-[#ebe3f8] to-[#ddd2f3] px-6 text-center">
              <div className="grid size-14 place-items-center rounded-2xl bg-white/80 text-violet-700 shadow-sm ring-1 ring-violet-900/5">
                <BookOpen className="size-7" strokeWidth={1.6} />
              </div>
              <p className="font-sans text-lg font-bold text-[#4b3a78]">
                {title}
              </p>
            </div>
          )}

          {/* light sweep */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-[left] duration-700 ease-out group-hover:left-[150%]"
          />

          {/* bottom shade + arrow reveal */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />

          <Badge className="absolute top-3 left-3 h-6 bg-white/92 px-2.5 font-sans text-[11px] font-bold tracking-wide text-violet-700 shadow-sm ring-1 ring-black/5 backdrop-blur-sm hover:bg-white">
            {category}
          </Badge>

          <span className="absolute right-3 bottom-3 grid size-9 translate-y-2 place-items-center rounded-full bg-white text-violet-700 opacity-0 shadow-lg transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-4" strokeWidth={2.2} />
          </span>
        </div>

        <CardContent className="flex flex-1 flex-col gap-2 p-4">
          <h2 className="font-sans line-clamp-2 text-lg leading-snug font-bold text-slate-900 transition-colors duration-300 group-hover:text-violet-700">
            {title}
          </h2>

          <p className="flex items-center gap-1.5 font-sans text-sm font-semibold text-slate-700">
            <UserRound
              className="size-4 shrink-0 text-violet-600"
              strokeWidth={1.75}
            />
            <span className="truncate">By {author}</span>
          </p>

          <div aria-hidden="true" className="h-px w-full bg-slate-200" />

          {description ? (
            <p className="line-clamp-2 font-sans text-xs leading-5 font-medium text-slate-600">
              {description}
            </p>
          ) : (
            <p className="font-sans text-xs leading-5 font-medium text-slate-500">
              No description added yet.
            </p>
          )}

          <div className="mt-auto pt-2">
            <Button
              nativeButton={false}
              render={<Link href={detailsHref} />}
              variant="outline"
              className="h-9 w-full gap-1.5 rounded-lg border-violet-200 bg-white font-sans text-sm font-semibold text-violet-700 hover:bg-violet-50 hover:text-violet-800"
            >
              View Details
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5"
                strokeWidth={2}
              />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
