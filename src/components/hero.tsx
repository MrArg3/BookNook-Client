import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="px-4 pt-5 pb-16 sm:px-6">
      <div className="relative mx-auto flex min-h-[585px] max-w-[1830px] items-center overflow-hidden rounded-3xl bg-[#6b665c]">
        <Image
          src="/hero-banner.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover saturate-[0.55]"
        />
        <div className="absolute inset-0 bg-[#4b463c]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />

        <div className="relative z-10 w-full max-w-[920px] px-8 py-16 sm:px-12 lg:px-20">
          <p className="font-mono text-[15px] font-semibold tracking-[0.42em] text-[#f5c24b] uppercase">
            Read &bull; Learn &bull; Grow
          </p>

          <h1 className="mt-6 max-w-[720px] font-heading text-5xl leading-[1.15] font-bold tracking-tight text-white sm:text-6xl lg:text-[4.75rem]">
            Discover a World of Books
          </h1>

          <p className="mt-7 max-w-[760px] text-[20px] leading-relaxed text-white/90">
            Explore amazing stories, expand your knowledge, and find your next
            favorite book.
          </p>

          <Link
            href="/books"
            className="mt-10 inline-flex h-14 items-center gap-3 rounded-full bg-[#FFD60A] px-9 text-base font-semibold text-[#151515] transition-colors hover:bg-[#f2c800] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Browse Books
            <ArrowRight className="size-5" strokeWidth={2.25} />
          </Link>
        </div>
      </div>
    </section>
  )
}
