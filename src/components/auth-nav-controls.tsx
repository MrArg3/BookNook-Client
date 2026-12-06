"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { CircleUser, LogIn, LogOut, UserRound } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToastManager } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"

type AuthNavControlsProps = {
  variant: "desktop" | "mobile"
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("")
}

export default function AuthNavControls({ variant }: AuthNavControlsProps) {
  const router = useRouter()
  const toastManager = useToastManager()
  const { data: session, isPending } = authClient.useSession()
  const [isSigningOut, setIsSigningOut] = useState(false)
  const user = session?.user
  const isMobile = variant === "mobile"

  const wrapperClassName = isMobile
    ? user
      ? "mt-6 flex justify-end border-t border-black/8 pt-6"
      : "mt-6 grid grid-cols-2 gap-3 border-t border-black/8 pt-6"
    : "hidden shrink-0 items-center gap-3 xl:flex"

  if (isPending) {
    return (
      <div className={wrapperClassName} aria-label="Loading account">
        <span className="sr-only">Loading account...</span>
        <span
          aria-hidden="true"
          className="ml-auto size-9 animate-pulse rounded-full bg-violet-100"
        />
      </div>
    )
  }

  if (!user) {
    return (
      <div className={wrapperClassName}>
        <Link
          href="/login"
          className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-[#5B21F0] px-3 text-sm font-medium text-white transition-colors hover:bg-[#4c17d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
        >
          <LogIn className="size-[18px]" strokeWidth={1.75} />
          Login
        </Link>
        <Link
          href="/register"
          className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-[#5B21F0] px-3 text-sm font-medium text-[#4c17d6] transition-colors hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
        >
          <CircleUser className="size-[18px]" strokeWidth={1.75} />
          Register
        </Link>
      </div>
    )
  }

  async function handleSignOut() {
    setIsSigningOut(true)

    try {
      const { error } = await authClient.signOut()

      if (error) {
        toastManager.add({
          type: "error",
          title: "Unable to log out",
          description: error.message,
        })
        return
      }

      router.refresh()
    } catch (error) {
      toastManager.add({
        type: "error",
        title: "Unable to log out",
        description:
          error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setIsSigningOut(false)
    }
  }

  return (
    <div className={wrapperClassName}>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`Open ${user.name || "user"} menu`}
          className="ml-auto grid size-10 place-items-center rounded-full outline-none ring-offset-2 transition hover:ring-2 hover:ring-violet-300 focus-visible:ring-2 focus-visible:ring-[#5B21F0]"
        >
          <Avatar className="size-9 ring-1 ring-violet-200">
            {user.image ? <AvatarImage src={user.image} alt="" /> : null}
            <AvatarFallback className="bg-violet-100 font-semibold text-violet-800">
              {getInitials(user.name || user.email) || <UserRound className="size-4" />}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-52">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="truncate px-2 py-1.5 text-sm font-semibold text-slate-900">
              {user.name || user.email}
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            render={<Link href="/profile" />}
            className="cursor-pointer gap-2 px-2 py-2"
          >
            <CircleUser className="size-4" />
            My Profile
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="cursor-pointer gap-2 px-2 py-2 text-red-600 focus:text-red-700"
          >
            <LogOut className="size-4" />
            {isSigningOut ? "Logging out..." : "Log Out"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
