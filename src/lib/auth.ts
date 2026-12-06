import { betterAuth } from "better-auth"
import { APIError, createAuthMiddleware } from "better-auth/api"
import { jwt } from "better-auth/plugins"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { MongoClient } from "mongodb"

const mongoUri = process.env.MONGODB_URI
const authSecret = process.env.BETTER_AUTH_SECRET
const authUrl = process.env.BETTER_AUTH_URL

if (!mongoUri) {
  throw new Error("MONGODB_URI is required to configure authentication.")
}

if (!authSecret) {
  throw new Error("BETTER_AUTH_SECRET is required to configure authentication.")
}

if (!authUrl) {
  throw new Error("BETTER_AUTH_URL is required to configure authentication.")
}

const client = new MongoClient(mongoUri)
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
    sendResetPassword: async ({ user, url }) => {
      const apiKey = process.env.RESEND_API_KEY
      const fromEmail = process.env.RESEND_FROM_EMAIL

      if (!apiKey || !fromEmail) {
        throw new Error(
          "Password reset email is not configured. Set RESEND_API_KEY and RESEND_FROM_EMAIL."
        )
      }

      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [user.email],
          subject: "Reset your BookNook password",
          text: `Use this link to reset your BookNook password: ${url}\n\nIf you did not request a password reset, you can ignore this email.`,
          html: `<p>Use the link below to reset your BookNook password. This link expires in one hour.</p><p><a href="${url}">Reset your password</a></p><p>If you did not request a password reset, you can ignore this email.</p>`,
        }),
      })

      if (!response.ok) {
        throw new Error(`Resend failed to send the reset email (${response.status}).`)
      }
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