import { betterAuth } from "better-auth"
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
  emailAndPassword: {
    enabled: true,
  },
})