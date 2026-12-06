import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import ResetPasswordForm from "@/components/reset-password-form"

export const metadata: Metadata = {
  title: "Reset Password — BookNook",
  description: "Set a new password for your BookNook account.",
}

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; error?: string }>
}) {
  const { token, error } = await searchParams
  const resetToken = error ? undefined : token

  return (
    <main className="flex flex-1 items-center justify-center bg-[#f4f4f5] px-4 py-12">
      <div className="w-full max-w-[420px] rounded-2xl border border-black/5 bg-white px-8 py-9 shadow-[0_2px_10px_rgba(0,0,0,0.06)] sm:px-10">
        <h1 className="text-center font-heading text-[28px] font-bold text-[#171717]">
          Reset your password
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
        {resetToken ? (
          <p className="mt-7 text-center font-serif text-[15.5px] leading-6 text-[#6b7280]">
            Choose a new password for your account.
          </p>
        ) : null}

        <ResetPasswordForm token={resetToken} />

        <p className="mt-6 text-center font-serif text-[15.5px] text-[#4b5563]">
          <Link
            href="/login"
            className="font-sans text-[#6d28d9] hover:underline"
          >
            Back to login
          </Link>
        </p>
      </div>
    </main>
  )
}
