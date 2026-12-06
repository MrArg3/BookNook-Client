import Link from "next/link"
import { ArrowRight } from "lucide-react"
import EmptyBooksIllustration from "@/components/empty-books-illustration"

type EmptyAccountStateProps = {
  eyebrow: string
  title: string
  description: string
  actionLabel: string
  actionHref: string
}

export default function EmptyAccountState({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyAccountStateProps) {
  return (
    <div className="flex min-h-[520px] flex-col items-center justify-center px-4 py-12 text-center">
      <EmptyBooksIllustration className="w-full max-w-[360px]" />
      <p className="mt-5 text-xs font-bold tracking-[0.2em] text-violet-700 uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
        {title}
      </h2>
      <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
        {description}
      </p>
      <Link
        href={actionHref}
        className="mt-7 inline-flex h-10 items-center gap-2 rounded-lg bg-[#5B21F0] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#4c17d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
      >
        {actionLabel}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  )
}
