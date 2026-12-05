import BorrowingSteps from "@/components/borrowing-steps"
import Hero from "@/components/hero"
import Reviews from "@/components/reviews"

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <BorrowingSteps />
      <Reviews />
    </main>
  )
}
