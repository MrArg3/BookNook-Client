"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useToastManager } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"

export default function LoginForm() {
  const router = useRouter()
  const toastManager = useToastManager()
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get("email") ?? "")
    const password = String(formData.get("password") ?? "")

    try {
      const { data, error } = await authClient.signIn.email({
        email,
        password,
      })

      if (error) {
        toastManager.add({
          type: "error",
          title: "Unable to sign in",
          description: error.message,
        })
        return
      }

      toastManager.add({
        type: "success",
        title: "Welcome back",
        description: `Signed in as ${data.user.name || data.user.email}.`,
      })
      router.push("/")
      router.refresh()
    } catch (error) {
      toastManager.add({
        type: "error",
        title: "Unable to sign in",
        description:
          error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="mt-6" onSubmit={handleSubmit}>
      <div className="space-y-5">
        <div>
          <label
            htmlFor="email"
            className="mb-2 block font-serif text-[15.5px] text-[#1f2937]"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            className="h-11 w-full rounded-xl bg-[#eef2fb] px-4 font-serif text-[15.5px] text-[#111827] shadow-[inset_0_1px_2px_rgba(15,23,42,0.05)] outline-none transition placeholder:text-[#7c8595] focus:bg-white focus:ring-2 focus:ring-[#5B21F0]/40"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-2 block font-serif text-[15.5px] text-[#1f2937]"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
            className="h-11 w-full rounded-xl bg-[#eef2fb] px-4 font-serif text-[15.5px] text-[#111827] shadow-[inset_0_1px_2px_rgba(15,23,42,0.05)] outline-none transition placeholder:text-[#7c8595] focus:bg-white focus:ring-2 focus:ring-[#5B21F0]/40"
          />
        </div>
      </div>

      <div className="mt-7 text-center">
        <Link
          href="/forgot-password"
          className="text-[16px] text-[#6d28d9] transition-colors hover:text-[#5B21F0] hover:underline"
        >
          Forgot your password?
        </Link>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 h-12 w-full rounded-xl bg-[#5B21F0] text-[17px] font-medium text-white transition-colors hover:bg-[#4c17d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Signing In..." : "Sign In"}
      </button>
    </form>
  )
}
