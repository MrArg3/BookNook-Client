import Link from "next/link"
import Image from "next/image";

import {
  ArrowLeftRight,
  BookMarked,
  BookOpen,
  CircleUser,
  LogIn,
  Menu,
  Plus,
} from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const navLinks = [
  { label: "Home", href: "/", icon: BookOpen },
  { label: "Library", href: "/books", icon: BookMarked },
  { label: "Share a Book", href: "/books/add", icon: Plus },
  { label: "My Shelf", href: "/my-books", icon: CircleUser },
  { label: "Current Loans", href: "/my-borrows", icon: ArrowLeftRight },
]

export default function Navbar() {
  return (
    <header className="w-full border-b border-black/8 bg-white">
      <nav className="relative mx-auto flex h-13 max-w-[1300px] items-center justify-between gap-6 px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
           
             <Image
      src="/booknook-logo.webp"
      alt="BookNook Logo"
      width={150}
      height={40}
      priority
      className="h-8 w-auto object-contain sm:h-9"
    />

        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 xl:flex">
          {navLinks.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex items-center gap-1 text-[13px] text-slate-800 transition-colors hover:text-violet-700"
              >
                <Icon className="size-[15px]" strokeWidth={1.75} />
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <Link
            href="/login"
            className="inline-flex h-8 items-center gap-2 rounded-lg bg-[#5B21F0] px-2 text-sm font-medium text-white transition-colors hover:bg-[#4c17d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
          >
            <LogIn className="size-[18px]" strokeWidth={1.75} />
            Sign In
          </Link>
          <Link
            href="/register"
            className="inline-flex h-8 items-center gap-2 rounded-lg border border-[#5B21F0] px-2 text-sm font-medium text-[#4c17d6] transition-colors hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
          >
            <CircleUser className="size-[18px]" strokeWidth={1.75} />
            Join
          </Link>
        </div>

        <Sheet>
          <SheetTrigger
            aria-label="Open navigation menu"
            className="grid size-10 shrink-0 place-items-center rounded-lg text-slate-800 transition-colors hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0] xl:hidden"
          >
            <Menu className="size-6" strokeWidth={1.75} />
          </SheetTrigger>
          <SheetContent side="right" className="p-0">
            <SheetHeader className="border-b border-black/8 px-6 py-5">
              <SheetTitle>
                <Link href="/" className="inline-flex">
                  <Image
                    src="/booknook-logo.webp"
                    alt="BookNook Logo"
                    width={150}
                    height={40}
                    priority
                    className="h-8 w-auto object-contain"
                  />
                </Link>
              </SheetTitle>
            </SheetHeader>

            <nav className="px-4 py-6" aria-label="Mobile navigation">
              <ul className="space-y-1">
                {navLinks.map(({ label, href, icon: Icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-[15px] font-medium text-slate-800 transition-colors hover:bg-violet-50 hover:text-violet-700"
                    >
                      <Icon className="size-[18px]" strokeWidth={1.75} />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-black/8 pt-6">
                <Link
                  href="/login"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#5B21F0] px-3 text-sm font-medium text-white transition-colors hover:bg-[#4c17d6]"
                >
                  <LogIn className="size-[18px]" strokeWidth={1.75} />
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#5B21F0] px-3 text-sm font-medium text-[#4c17d6] transition-colors hover:bg-violet-50"
                >
                  <CircleUser className="size-[18px]" strokeWidth={1.75} />
                  Join
                </Link>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
