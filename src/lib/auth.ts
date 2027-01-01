import { betterAuth } from "better-auth"
import { APIError, createAuthMiddleware } from "better-auth/api"
import { jwt } from "better-auth/plugins"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { getMongoClient } from "@/lib/mongodb"

const authSecret = process.env.BETTER_AUTH_SECRET
const authUrl = process.env.BETTER_AUTH_URL
const googleClientId = process.env.BETTER_AUTH_GOOGLE_CLIENT_ID
const googleClientSecret = process.env.BETTER_AUTH_GOOGLE_SECRET

if (!authSecret) {
  throw new Error("BETTER_AUTH_SECRET is required to configure authentication.")
}

if (!authUrl) {
  throw new Error("BETTER_AUTH_URL is required to configure authentication.")
}

if (!googleClientId || !googleClientSecret) {
  throw new Error(
    "BETTER_AUTH_GOOGLE_CLIENT_ID and BETTER_AUTH_GOOGLE_SECRET are required for Google sign-in."
  )
}

// Shared with the rest of the app (see lib/mongodb.ts). Start connecting before
// Better Auth creates indexes; otherwise the adapter's fire-and-forget index
// setup can race with the serverless function's cold-start lifecycle.
const client = getMongoClient()
void client.connect().catch((error: unknown) => {
  console.error("Failed to connect to MongoDB for Better Auth.", error)
})
const db = client.db("booknook")

export const auth = betterAuth({
  baseURL: authUrl,
  secret: authSecret,
  database: mongodbAdapter(db, { client }),
  plugins: [
    jwt({
      jwt: {
        audience: "booknook-api",
        definePayload: ({ user }) => ({
          email: user.email,
          name: user.name,
        }),
      },
    }),
  ],
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 7 * 24 * 60 * 60,
    },
  },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
   
  },
  socialProviders: {
    google: {
      clientId: googleClientId,
      clientSecret: googleClientSecret,
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (
        ctx.path !== "/sign-up/email" &&
        ctx.path !== "/reset-password" &&
        ctx.path !== "/change-password"
      ) {
        return
      }

      const body = ctx.body
      if (!body || typeof body !== "object") return

      const password =
        ctx.path === "/sign-up/email"
          ? "password" in body
            ? body.password
            : undefined
          : "newPassword" in body
            ? body.newPassword
            : undefined

      if (typeof password !== "string") return

      if (
        password.length < 6 ||
        !/[A-Z]/.test(password) ||
        !/[a-z]/.test(password)
      ) {
        throw APIError.from("BAD_REQUEST", {
          code: "PASSWORD_REQUIREMENTS_NOT_MET",
          message:
            "Password must be at least 6 characters and include an uppercase and a lowercase letter.",
        })
      }
    }),
  },
})