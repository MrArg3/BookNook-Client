import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import LoginForm from "@/components/login-form"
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

        <LoginForm />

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
