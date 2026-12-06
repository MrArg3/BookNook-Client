import { MongoClient } from "mongodb"

const uri = process.env.MONGODB_URI

if (!uri) {
  throw new Error("MONGODB_URI is required to connect to MongoDB.")
}

const globalForMongo = globalThis as typeof globalThis & {
  bookNookMongoClientPromise?: Promise<MongoClient>
}

const clientPromise =
  globalForMongo.bookNookMongoClientPromise ??
  new MongoClient(uri).connect()

if (process.env.NODE_ENV !== "production") {
  globalForMongo.bookNookMongoClientPromise = clientPromise
}

export async function getDatabase() {
  return (await clientPromise).db("booknook")
}
