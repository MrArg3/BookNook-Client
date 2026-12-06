import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import ForgotPasswordForm from "@/components/forgot-password-form"

export const metadata: Metadata = {
  title: "Forgot Password — BookNook",
  description: "Request a secure password reset link for your BookNook account.",
}

export default function ForgotPasswordPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[#f4f4f5] px-4 py-12">
      <div className="w-full max-w-[420px] rounded-2xl border border-black/5 bg-white px-8 py-9 shadow-[0_2px_10px_rgba(0,0,0,0.06)] sm:px-10">
        <h1 className="text-center font-heading text-[28px] font-bold text-[#171717]">
          Forgot your password?
        </h1>
        <div className="mt-7 flex items-center justify-center">
          <Image
            src="/booknook-logo.webp"
            alt="BookNook Logo"
            width={150}
            height={40}
            priority
            className="h-9 w-auto object-contain"
          />
        </div>
        <p className="mt-7 text-center font-serif text-[15.5px] leading-6 text-[#6b7280]">
          Enter the email address linked to your account and we&apos;ll send you
          a link to reset your password.
        </p>

        <ForgotPasswordForm />

        <p className="mt-6 text-center font-serif text-[15.5px] text-[#4b5563]">
          Remembered your password?{" "}
          <Link
            href="/login"
            className="font-sans text-[#6d28d9] hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  )
}
