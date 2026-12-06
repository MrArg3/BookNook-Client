"use client"

import { authClient } from "@/lib/auth-client"

export async function getTokenFromClient() {
  const { data, error } = await authClient.token()

  if (error) {
    throw new Error(error.message)
  }

  if (!data?.token) {
    throw new Error("You must be signed in to perform this action.")
  }

  return data.token
}
