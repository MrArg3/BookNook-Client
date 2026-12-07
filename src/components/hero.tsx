"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

const slides = [
  {
    id: "stories",
    image: "/hero-banner.jpg",
    eyebrow: "Pick up • Settle in • Escape",
    title: "Stories for Every Chapter",
    text: "Browse thoughtful collections, meet unfamiliar voices, and keep the books you want to revisit close at hand.",
  },
  {
    id: "classics",
    image: "/hero-banner-2.jpeg",
    eyebrow: "Timeless • Treasured • Essential",
    title: "Classics Worth Revisiting",
    text: "From enduring masterpieces to forgotten gems, rediscover the books that have shaped generations of readers.",
  },
  {
    id: "discover",
    image: "/hero-banner-3.jpeg",
    eyebrow: "Discover • Borrow • Delight",
    title: "Your Next Read Awaits",
    text: "Fresh arrivals and staff picks land every week, so there is always something new waiting on the shelf for you.",
  },
]

export default function Hero() {
  return (
    <section className="px-4 pt-5 pb-16 sm:px-6">
      <div className="relative mx-auto max-w-[1830px] overflow-hidden rounded-3xl bg-[#6b665c]">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          loop
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          navigation
          pagination={{ clickable: true }}
          className="hero-swiper min-h-[450px]"
        >
          {slides.map(({ id, image, eyebrow, title, text }) => (
            <SwiperSlide
              key={id}
              className="relative flex min-h-[450px] items-center overflow-hidden"
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="100vw"
                className="object-cover saturate-[0.55]"
              />
              <div className="absolute inset-0 bg-[#4b463c]/40" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />

              <div className="relative z-10 w-full max-w-[920px] px-8 py-16 sm:px-12 lg:px-20">
                <p className="font-mono text-[15px] font-semibold tracking-[0.42em] text-[#f5c24b] uppercase">
                  {eyebrow}
                </p>

                <h1 className="mt-5 max-w-[720px] font-heading text-4xl leading-[1.15] font-bold tracking-tight text-white sm:text-6xl lg:text-[4rem]">
                  {title}
                </h1>

                <p className="mt-7 max-w-[760px] text-[20px] leading-relaxed text-white/90">
                  {text}
                </p>

                <Link
                  href="/books"
                  className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-[#FFD60A] px-6 text-base font-semibold text-[#151515] transition-colors hover:bg-[#f2c800] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Browse Books
                  <ArrowRight className="size-5" strokeWidth={2.25} />  
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
