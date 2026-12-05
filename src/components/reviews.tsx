import { Star } from "lucide-react"

const reviews = [
  {
    id: 1,
    name: "Ayesha Rahman",
    role: "Book Enthusiast",
    initials: "AR",
    quote:
      "“BookNook has completely changed the way I read. The collection is amazing and finding new books is so easy!”",
  },
  {
    id: 2,
    name: "Rafiul Islam",
    role: "Regular Reader",
    initials: "RI",
    quote:
      "“A simple and beautiful platform with a great collection of books. I love how easy it is to discover something new.”",
  },
  {
    id: 3,
    name: "Nusrat Jahan",
    role: "Student",
    initials: "NJ",
    quote:
      "“The borrowing process is simple, and there are so many interesting books to choose from. Highly recommended!”",
  },
]

export default function Reviews() {
  return (
    <section className="bg-[#faf9f7] px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto w-full max-w-[1600px]">
        <p className="text-center text-[12px] font-bold tracking-[0.18em] text-[#5B21F0] uppercase">
          What Readers Say
        </p>

        <h2 className="mt-4 text-center font-heading text-[38px] leading-tight font-bold text-[#111111] sm:text-[42px]">
          Loved by Our Readers
        </h2>

        <p className="mt-5 text-center font-serif text-[17px] text-[#6b7280]">
          See what our readers have to say about their experience with BookNook.
        </p>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map(({ id, name, role, initials, quote }) => (
            <article
              key={id}
              className="flex min-h-[330px] flex-col rounded-2xl border border-[#ececec] bg-white p-9 pb-20 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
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
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#5B45E8] text-[15px] font-semibold text-white">
                  {initials}
                </span>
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
