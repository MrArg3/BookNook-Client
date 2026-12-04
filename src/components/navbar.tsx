import Link from "next/link"
import Image from "next/image";

import {
  ArrowLeftRight,
  BookMarked,
  BookOpen,
  CircleUser,
  LogIn,
  Plus,
} from "lucide-react"

const navLinks = [
  { label: "Home", href: "/", icon: BookOpen },
  { label: "All Books", href: "/books", icon: BookMarked },
  { label: "Add Book", href: "/books/add", icon: Plus },
  { label: "My Books", href: "/my-books", icon: CircleUser },
  { label: "My Borrows", href: "/my-borrows", icon: ArrowLeftRight },
]

export default function Navbar() {
  return (
    <header className="w-full border-b border-black/5 bg-white">
      <nav className="mx-auto flex h-20 max-w-[1300px] items-center justify-between gap-6 px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
            {/* <svg
              viewBox="0 0 48 48"
              className="size-9"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <linearGradient
                  id="booknook-logo-gradient"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#4F9CF9" />
                  <stop offset="55%" stopColor="#5B5BF6" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
              <path
                d="M4 11c5.8-3.9 13.3-3.5 18 1.2v26.3c-4.7-4.7-12.2-5.1-18-1.2V11Z"
                fill="url(#booknook-logo-gradient)"
              />
              <path
                d="M44 11c-5.8-3.9-13.3-3.5-18 1.2v26.3c4.7-4.7 12.2-5.1 18-1.2V11Z"
                fill="url(#booknook-logo-gradient)"
              />
              <path
                d="M39 1.5l1.5 4.2 4.2 1.5-4.2 1.5L39 12.9l-1.5-4.2-4.2-1.5 4.2-1.5L39 1.5Z"
                fill="#8B5CF6"
              />
            </svg> */}
             <Image
      src="/booknook-logo.webp"
      alt="BookNook Logo"
      width={150}
      height={40}
      priority
      className="object-contain"
    />
          {/* <span className="text-[26px] font-extrabold tracking-tight text-[#2b1a5e]">
            BookNook
          </span> */}
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
          {navLinks.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex items-center gap-2 text-[15px] text-slate-800 transition-colors hover:text-violet-700"
              >
                <Icon className="size-[18px]" strokeWidth={1.75} />
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/login"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#5B21F0] px-4 text-sm font-medium text-white transition-colors hover:bg-[#4c17d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
          >
            <LogIn className="size-[18px]" strokeWidth={1.75} />
            Login
          </Link>
          <Link
            href="/register"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#5B21F0] px-4 text-sm font-medium text-[#4c17d6] transition-colors hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
          >
            <CircleUser className="size-[18px]" strokeWidth={1.75} />
            Register
          </Link>
        </div>
      </nav>
    </header>
  )
}
