"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useToastManager } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"

const fieldClassName =
  "h-11 w-full rounded-xl bg-[#eef2fb] px-4 font-serif text-[15.5px] text-[#111827] shadow-[inset_0_1px_2px_rgba(15,23,42,0.05)] outline-none transition placeholder:text-[#7c8595] focus:bg-white focus:ring-2 focus:ring-[#5B21F0]/40"

export default function ResetPasswordForm({
  token,
}: {
  token?: string
}) {
  const toastManager = useToastManager()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!token) return

    const formData = new FormData(event.currentTarget)
    const password = String(formData.get("password") ?? "")
    const confirmPassword = String(formData.get("confirmPassword") ?? "")

    if (password !== confirmPassword) {
      toastManager.add({
        type: "error",
        title: "Passwords do not match",
        description: "Enter the same password in both fields.",
      })
      return
    }

    setIsSubmitting(true)

    try {
      const { error } = await authClient.resetPassword({
        newPassword: password,
        token,
      })

      if (error) {
        toastManager.add({
          type: "error",
          title: "Unable to reset password",
          description: error.message,
        })
        return
      }

      setIsComplete(true)
    } catch (error) {
      toastManager.add({
        type: "error",
        title: "Unable to reset password",
        description:
          error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isComplete) {
    return (
      <div className="mt-7 rounded-xl bg-emerald-50 p-4 text-center">
        <p className="font-medium text-slate-900">Password updated</p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Your password has been changed. Sign in with your new password.
        </p>
        <Link
          href="/login"
          className="mt-4 inline-block text-sm font-medium text-[#6d28d9] hover:underline"
        >
          Go to login
        </Link>
      </div>
    )
  }

  if (!token) {
    return (
      <div className="mt-7 rounded-xl bg-amber-50 p-4 text-center">
        <p className="font-medium text-slate-900">Reset link is invalid or expired</p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Request a new link to reset your password.
        </p>
        <Link
          href="/forgot-password"
          className="mt-4 inline-block text-sm font-medium text-[#6d28d9] hover:underline"
        >
          Request a new link
        </Link>
      </div>
    )
  }

  return (
    <form className="mt-8" onSubmit={handleSubmit}>
      <div className="space-y-5">
        <div>
          <label
            htmlFor="password"
            className="mb-2 block font-serif text-[15.5px] text-[#1f2937]"
          >
            New password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={6}
            pattern="(?=.*[a-z])(?=.*[A-Z]).{6,}"
            title="Use at least 6 characters, including an uppercase and a lowercase letter."
            required
            className={fieldClassName}
          />
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="mb-2 block font-serif text-[15.5px] text-[#1f2937]"
          >
            Confirm new password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            minLength={6}
            pattern="(?=.*[a-z])(?=.*[A-Z]).{6,}"
            title="Use at least 6 characters, including an uppercase and a lowercase letter."
            required
            className={fieldClassName}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 h-12 w-full rounded-xl bg-[#5B21F0] text-[16px] font-medium text-white transition-colors hover:bg-[#4c17d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Updating..." : "Update Password"}
      </button>
    </form>
  )
}
