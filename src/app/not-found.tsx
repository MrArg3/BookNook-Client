import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Home } from "lucide-react"
import NotFoundIllustration from "@/components/not-found-illustration"

export const metadata: Metadata = {
  title: "Page Not Found — BookNook",
  description: "We couldn't find the page you were looking for.",
}

export default function NotFound() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-gradient-to-b from-violet-50 via-white to-[#f7f7f8] px-4 py-12">
      <div
        aria-hidden="true"
        className="absolute top-12 left-[12%] size-3 animate-pulse rounded-full bg-amber-300"
      />
      <div
        aria-hidden="true"
        className="absolute right-[14%] bottom-24 size-4 animate-pulse rounded-full bg-violet-200 [animation-delay:700ms]"
      />

      <section className="relative flex w-full max-w-xl flex-col items-center text-center">
        <p className="rounded-full border border-violet-200 bg-white/80 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-violet-700 uppercase shadow-sm">
          404 · Page not found
        </p>

        <NotFoundIllustration />

        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          This page is off the shelf
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-slate-600 sm:text-base">
          We couldn&apos;t find the page you were looking for. Let&apos;s get you
          back to your next great read.
        </p>

        <Link
          href="/"
          className="group mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-[#5B21F0] px-5 text-sm font-semibold text-white shadow-md shadow-violet-700/20 transition duration-200 hover:-translate-y-0.5 hover:bg-[#4c17d6] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
        >
          <Home className="size-4" aria-hidden="true" />
          Back to Home
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </section>
    </main>
  )
}
