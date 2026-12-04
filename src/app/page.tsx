import Hero from "@/components/hero"
import Navbar from "@/components/navbar"

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-white">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Hero />
      </main>
    </div>
  )
}
