"use client"

import Link from "next/link"
import {
  ArrowLeftRight,
  BookMarked,
  BookOpen,
  CircleUser,
  Plus,
} from "lucide-react"
import { authClient } from "@/lib/auth-client"

const publicLinks = [{ label: "Home", href: "/", icon: BookOpen },
  { label: "All Books", href: "/books", icon: BookMarked }]

const accountLinks = [
  { label: "Add Book", href: "/books/add", icon: Plus },
  { label: "My Books", href: "/my-books", icon: CircleUser },
  { label: "My Borrows", href: "/my-borrows", icon: ArrowLeftRight },
]

type AuthNavLinksProps = {
  variant: "desktop" | "mobile"
}

export default function AuthNavLinks({ variant }: AuthNavLinksProps) {
  const { data: session } = authClient.useSession()
  const links = session?.user ? [...publicLinks, ...accountLinks] : publicLinks

  if (variant === "mobile") {
    return (
      <nav className="px-4 py-6" aria-label="Mobile navigation">
        <ul className="space-y-1">
          {links.map(({ label, href, icon: Icon }) => (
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
      </nav>
    )
  }

  return (
    <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 xl:flex">
      {links.map(({ label, href, icon: Icon }) => (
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
  )
}
