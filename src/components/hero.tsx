import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="px-4 pt-5 pb-16 sm:px-6">
      <div className="relative mx-auto flex min-h-[450px] max-w-[1830px] items-center overflow-hidden rounded-3xl bg-[#6b665c]">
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
            Pick up &bull; Settle in &bull; Escape
          </p>

          <h1 className="mt-5 max-w-[720px] font-heading text-4xl leading-[1.15] font-bold tracking-tight text-white sm:text-6xl lg:text-[4rem]">
            Stories for Every Chapter
          </h1>

          <p className="mt-7 max-w-[760px] text-[20px] leading-relaxed text-white/90">
            Browse thoughtful collections, meet unfamiliar voices, and keep the
            books you want to revisit close at hand.
          </p>

          <Link
            href="/books"
            className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-[#FFD60A] px-6 text-base font-semibold text-[#151515] transition-colors hover:bg-[#f2c800] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Explore the Library
            <ArrowRight className="size-5" strokeWidth={2.25} />
          </Link>
        </div>
      </div>
    </section>
  )
}
