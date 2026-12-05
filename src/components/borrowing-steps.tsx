const steps = [
  {
    number: "01",
    title: "Choose a Book",
    description:
      "Browse our collection and find a book you would like to read.",
  },
  {
    number: "02",
    title: "Borrow the Book",
    description:
      "Open the book details and request the book you want to borrow.",
  },
  {
    number: "03",
    title: "Read & Enjoy",
    description:
      "Enjoy your book and make the most of your reading time.",
  },
  {
    number: "04",
    title: "Return the Book",
    description:
      "Return the book within the given borrowing period so others can enjoy it too.",
  },
]

export default function BorrowingSteps() {
  return (
    <section className="bg-white pt-10 pb-16 sm:pt-12 sm:pb-20">
      <div className="mx-auto w-full max-w-[1300px] px-6">
        <p className="text-[12px] font-bold tracking-[0.18em] text-[#5B21F0] uppercase">
          Simple &amp; Easy
        </p>

        <h2 className="mt-4 font-heading text-[40px] leading-tight font-bold text-[#111111] sm:text-[42px]">
          How Borrowing Works
        </h2>

        <p className="mt-5 max-w-[680px] font-serif text-[17px] leading-relaxed text-[#6b7280]">
          Borrowing a book from our library is simple. Follow these four steps
          and start your reading journey.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map(({ number, title, description }) => (
            <div
              key={number}
              className="flex items-center gap-5 rounded-2xl bg-[#f6f6f7] p-6"
            >
              <span className="grid size-16 shrink-0 place-items-center rounded-full bg-[#5B45E8] text-[16px] font-bold text-white">
                {number}
              </span>
              <div>
                <h3 className="font-serif text-[17px] font-bold text-[#171717]">
                  {title}
                </h3>
                <p className="mt-2 font-serif text-[15px] leading-relaxed text-[#6b7280]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
