import type { Metadata } from "next"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { Mail, UserRound } from "lucide-react"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { auth } from "@/lib/auth"

export const metadata: Metadata = {
  title: "My Profile — BookNook",
  description: "View your BookNook account profile.",
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("")
}

export default async function ProfilePage() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    redirect("/login")
  }

  const { user } = session

  return (
    <main className="flex flex-1 items-start justify-center bg-[#f7f7f8] px-4 py-10 sm:px-6 sm:py-16">
      <section className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-10">
        <div className="flex flex-col items-center text-center">
          <Avatar size="lg" className="size-24 ring-2 ring-violet-200">
            {user.image ? <AvatarImage src={user.image} alt={`${user.name} profile`} /> : null}
            <AvatarFallback className="bg-violet-100 text-2xl font-semibold text-violet-800">
              {getInitials(user.name || user.email) || (
                <UserRound className="size-8" />
              )}
            </AvatarFallback>
          </Avatar>
          <h1 className="mt-5 font-heading text-3xl font-bold text-slate-900">
            My Profile
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Your BookNook account details
          </p>
        </div>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-[#f7f5fc] p-5 ring-1 ring-violet-900/5">
            <dt className="flex items-center gap-2 text-xs font-semibold tracking-wide text-violet-700 uppercase">
              <UserRound className="size-4" />
              Name
            </dt>
            <dd className="mt-2 break-words font-medium text-slate-900">
              {user.name || "Name not provided"}
            </dd>
          </div>
          <div className="rounded-xl bg-[#f7f5fc] p-5 ring-1 ring-violet-900/5">
            <dt className="flex items-center gap-2 text-xs font-semibold tracking-wide text-violet-700 uppercase">
              <Mail className="size-4" />
              Email
            </dt>
            <dd className="mt-2 break-all font-medium text-slate-900">
              {user.email}
            </dd>
          </div>
        </dl>
      </section>
    </main>
  )
}
