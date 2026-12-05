import Image from "next/image"
import { Star } from "lucide-react"

const reviews = [
  {
    id: 1,
    name: "Emma Caldwell",
    role: "Weekend Reader",
    image: "/reader-emma.jpg",
    quote:
      "“I can move from a quick recommendation to my next read without feeling overwhelmed. The catalog feels organized around real curiosity.”",
  },
  {
    id: 2,
    name: "Daniel Brooks",
    role: "Local Book Club Member",
    image: "/reader-daniel.jpg",
    quote:
      "“It makes planning our monthly picks much easier. I like that each search shows enough to decide without scrolling forever.”",
  },
  {
    id: 3,
    name: "Sophia Martinez",
    role: "Graduate Student",
    image: "/reader-sophia.jpg",
    quote:
      "“Checking out titles is straightforward, and the account page keeps my active loans easy to track between busy weeks.”",
  },
]

export default function Reviews() {
  return (
    <section className="bg-[#faf9f7] px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto w-full max-w-[1300px]">
        <p className="text-center text-[12px] font-bold tracking-[0.18em] text-[#5B21F0] uppercase">
          From the Reading Room
        </p>

        <h2 className="mt-4 text-center font-heading text-[38px] leading-tight font-bold text-[#111111] sm:text-[42px]">
          Notes from Our Community
        </h2>

        <p className="mt-5 text-center font-serif text-[17px] text-[#6b7280]">
          Practical perspectives from readers using BookNook day to day.
        </p>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map(({ id, name, role, image, quote }) => (
            <article
              key={id}
              className="flex min-h-[330px] flex-col rounded-2xl border border-[#ececec] bg-white p-9 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
            >
              <div
                className="flex items-center gap-1"
                aria-label="Rated 5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="size-5 fill-[#F5A623] text-[#F5A623]"
                    strokeWidth={1}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="mt-6 font-serif text-[16px] leading-8 text-[#4b5563]">
                {quote}
              </p>

              <div className="mt-auto flex items-center gap-4 pt-14">
                <Image
                  src={image}
                  alt={`${name} profile`}
                  width={56}
                  height={56}
                  className="size-14 shrink-0 rounded-full object-cover"
                />
                <div>
                  <p className="font-serif text-[17px] font-bold text-[#171717]">
                    {name}
                  </p>
                  <p className="mt-0.5 text-[15px] text-[#6b7280]">{role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
