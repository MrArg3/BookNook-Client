"use client"

import { useState } from "react"
import GoogleIcon from "@/components/google-icon"
import { useToastManager } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"

export default function GoogleSignInButton({
  className,
}: {
  className: string
}) {
  const [isSigningIn, setIsSigningIn] = useState(false)
  const toastManager = useToastManager()

  async function handleSignIn() {
    setIsSigningIn(true)

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      })

      if (error) {
        toastManager.add({
          type: "error",
          title: "Unable to continue with Google",
          description: error.message,
        })
      }
    } catch (error) {
      toastManager.add({
        type: "error",
        title: "Unable to continue with Google",
        description:
          error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setIsSigningIn(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleSignIn}
      disabled={isSigningIn}
      className={`${className} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      <GoogleIcon />
      {isSigningIn ? "Connecting to Google..." : "Continue with Google"}
    </button>
  )
}
