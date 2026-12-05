import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import GoogleIcon from "@/components/google-icon"

export const metadata: Metadata = {
  title: "Register — BookNook",
  description: "Create an account to borrow and organize books at BookNook.",
}

const fieldClassName =
  "h-9 w-full rounded-lg border border-[#e2e4e9] bg-white px-3.5 text-[15px] text-[#111827] outline-none transition placeholder:text-[#9aa0aa] focus:border-[#5B21F0] focus:ring-2 focus:ring-[#5B21F0]/20"

export default function RegisterPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[#f4f4f5] px-4 py-10">
      <div className="w-full max-w-[480px]">
        <div className="rounded-2xl border border-black/5 bg-white px-6 pt-12 pb-6 shadow-[0_2px_10px_rgba(0,0,0,0.06)]">
          <div className="flex items-center justify-center gap-3">
            <h1 className="font-heading text-[28px] font-bold text-[#171717]">
              Start your shelf
            </h1>
            <Image
              src="/booknook-logo.webp"
              alt="BookNook Logo"
              width={150}
              height={40}
              priority
              className="h-7 w-auto object-contain"
            />
          </div>

          <p className="mt-8 text-center font-serif text-[15.5px] text-[#6b7280]">
            Sign up with your Google account
          </p>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              className="inline-flex h-9 items-center gap-2.5 rounded-lg border border-[#d1d5db] bg-white px-4 text-[15px] font-medium text-[#1f2937] shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
            >
              <GoogleIcon />
              Continue with Google
            </button>
          </div>

          <div className="mt-4 h-px bg-[#e5e7eb]" />
          <p className="mt-3 text-center font-serif text-[16px] text-[#374151]">
            Or enter your details
          </p>

          <form className="mt-2">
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
                  placeholder="Maya Wilson"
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
                  placeholder="maya@example.com"
                  className={fieldClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="imageUrl"
                  className="mb-1 block text-sm font-medium text-[#1f2937]"
                >
                  ImageURL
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
                  className={fieldClassName}
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 h-11 w-full rounded-lg bg-[#5B21F0] text-[16px] font-medium text-white transition-colors hover:bg-[#4c17d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
            >
              Create Account
            </button>
          </form>

          <p className="mt-5 text-center font-serif text-[15.5px] text-[#4b5563]">
            Already a member?{" "}
            <Link
              href="/login"
              className="font-sans text-[#6d28d9] hover:underline"
            >
              Log In
            </Link>
          </p>
        </div>

        <p className="mt-8 text-center text-[14px] leading-relaxed text-[#6b7280]">
          By clicking continue, you agree to our{" "}
          <Link href="/terms" className="underline hover:text-[#374151]">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline hover:text-[#374151]">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </main>
  )
}
