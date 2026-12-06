"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { useToastManager } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"

const fieldClassName =
  "h-9 w-full rounded-lg border border-[#e2e4e9] bg-white px-3.5 text-[15px] text-[#111827] outline-none transition placeholder:text-[#9aa0aa] focus:border-[#5B21F0] focus:ring-2 focus:ring-[#5B21F0]/20"

export default function RegisterForm() {
  const router = useRouter()
  const toastManager = useToastManager()
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const password = String(formData.get("password") ?? "")
    const image = String(formData.get("imageUrl") ?? "").trim()

    try {
      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password,
        image: image || undefined,
      })

      if (error) {
        toastManager.add({
          type: "error",
          title: "Unable to create account",
          description: error.message,
        })
        return
      }

      toastManager.add({
        type: "success",
        title: "Account created",
        description: `Welcome to BookNook, ${data.user.name}.`,
      })
      router.push("/")
      router.refresh()
    } catch (error) {
      toastManager.add({
        type: "error",
        title: "Unable to create account",
        description:
          error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="mt-2" onSubmit={handleSubmit}>
      <div className="space-y-7">
        <div>
          <label
            htmlFor="name"
            className="mb-1 block text-sm font-medium text-[#1f2937]"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Kevin Wilson"
            required
            className={fieldClassName}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1 block text-sm font-medium text-[#1f2937]"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="kevin@example.com"
            required
            className={fieldClassName}
          />
        </div>

        <div>
          <label
            htmlFor="imageUrl"
            className="mb-1 block text-sm font-medium text-[#1f2937]"
          >
            Image URL
          </label>
          <input
            id="imageUrl"
            name="imageUrl"
            type="url"
            placeholder="https://example.com/image.jpg"
            className={fieldClassName}
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1 block text-sm font-medium text-[#1f2937]"
          >
            Password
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
          <ul className="mt-2 space-y-1 text-xs text-[#6b7280]">
            <li>Must have an uppercase letter in the password</li>
            <li>Must have a lowercase letter in the password</li>
            <li>Length must be at least 6 characters</li>
          </ul>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 h-11 w-full rounded-lg bg-[#5B21F0] text-[16px] font-medium text-white transition-colors hover:bg-[#4c17d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Creating Account..." : "Create Account"}
      </button>
    </form>
  )
}
