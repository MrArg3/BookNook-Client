import { Suspense } from "react"
import BorrowingSteps from "@/components/borrowing-steps"
import Hero from "@/components/hero"
import NewArrivals, { NewArrivalsLoading } from "@/components/new-arrivals"
import Reviews from "@/components/reviews"

function HeroFallback() {
  return (
    <section className="px-4 pt-5 pb-16 sm:px-6">
      <div className="mx-auto min-h-[450px] max-w-[1830px] animate-pulse rounded-3xl bg-[#6b665c]/20" />
    </section>
  )
}

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Suspense fallback={<HeroFallback />}>
        <Hero />
      </Suspense>
      <Suspense fallback={<NewArrivalsLoading />}>
        <NewArrivals />
      </Suspense>
      <BorrowingSteps />
      <Reviews />
    </main>
  )
}
