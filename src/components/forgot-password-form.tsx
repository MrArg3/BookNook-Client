"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useToastManager } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"

const fieldClassName =
  "h-11 w-full rounded-xl bg-[#eef2fb] px-4 font-serif text-[15.5px] text-[#111827] shadow-[inset_0_1px_2px_rgba(15,23,42,0.05)] outline-none transition placeholder:text-[#7c8595] focus:bg-white focus:ring-2 focus:ring-[#5B21F0]/40"

export default function ForgotPasswordForm() {
  const toastManager = useToastManager()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [emailSent, setEmailSent] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get("email") ?? "").trim()

    try {
      const { error } = await authClient.requestPasswordReset({
        email,
        redirectTo: `${window.location.origin}/reset-password`,
      })

      if (error) {
        toastManager.add({
          type: "error",
          title: "Unable to send reset link",
          description: error.message,
        })
        return
      }

      setEmailSent(true)
    } catch (error) {
      toastManager.add({
        type: "error",
        title: "Unable to send reset link",
        description:
          error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (emailSent) {
    return (
      <div className="mt-7 rounded-xl bg-violet-50 p-4 text-center">
        <p className="font-medium text-slate-900">Check your inbox</p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          If an account exists for that email, we&apos;ve sent a password reset
          link. The link expires in one hour.
        </p>
        <Link
          href="/login"
          className="mt-4 inline-block text-sm font-medium text-[#6d28d9] hover:underline"
        >
          Return to login
        </Link>
      </div>
    )
  }

  return (
    <form className="mt-8" onSubmit={handleSubmit}>
      <label
        htmlFor="reset-email"
        className="mb-2 block font-serif text-[15.5px] text-[#1f2937]"
      >
        Email
      </label>
      <input
        id="reset-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        required
        className={fieldClassName}
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 h-12 w-full rounded-xl bg-[#5B21F0] text-[16px] font-medium text-white transition-colors hover:bg-[#4c17d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send Reset Link"}
      </button>
    </form>
  )
}
