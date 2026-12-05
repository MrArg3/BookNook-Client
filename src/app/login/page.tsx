import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import GoogleIcon from "@/components/google-icon"

export const metadata: Metadata = {
  title: "Login — BookNook",
  description: "Sign in to manage your BookNook reading account.",
}

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[#f4f4f5] px-4 py-12">
      <div className="w-full max-w-[420px] rounded-2xl border border-black/5 bg-white px-10 py-9 shadow-[0_2px_10px_rgba(0,0,0,0.06)]">
        <h1 className="text-center font-heading text-[30px] font-bold text-[#171717]">
          Good to see you
        </h1>

        <div className="mt-9 flex items-center justify-center">
          <Image
            src="/booknook-logo.webp"
            alt="BookNook Logo"
            width={150}
            height={40}
            priority
            className="h-9 w-auto object-contain"
          />
        </div>

        <p className="mt-12 text-center font-serif text-[16px] text-[#6b7280]">
          Continue using your Google account
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            className="inline-flex h-10 items-center gap-2.5 rounded-lg border border-[#d1d5db] bg-white px-4 text-[15px] font-medium text-[#1f2937] shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
          >
            <GoogleIcon />
            Continue with Google
          </button>
        </div>

        <div className="relative mt-8 flex items-center justify-center">
          <div className="absolute inset-x-0 h-px bg-[#e5e7eb]" />
          <span className="relative bg-white px-3 font-serif text-[16px] text-[#374151]">
            Or use your email
          </span>
        </div>

        <form className="mt-6">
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
                placeholder="••••••••••••••"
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
            className="mt-6 h-12 w-full rounded-xl bg-[#5B21F0] text-[17px] font-medium text-white transition-colors hover:bg-[#4c17d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0]"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center font-serif text-[15.5px] text-[#4b5563]">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-sans text-[#6d28d9] hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </main>
  )
}
