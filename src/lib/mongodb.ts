import { MongoClient } from "mongodb"

const uri = process.env.MONGODB_URI

if (!uri) {
  throw new Error("MONGODB_URI is required to connect to MongoDB.")
}

const mongoUri: string = uri

const globalForMongo = globalThis as typeof globalThis & {
  bookNookMongoClient?: MongoClient
  bookNookMongoClientPromise?: Promise<MongoClient>
}

/**
 * One shared, lazily connected client for the whole process.
 *
 * On Vercel each warm function instance reuses `globalThis`, so caching the
 * client there (in every environment, not just development) prevents a new
 * connection pool/topology per module reload. The pool stays small because
 * every concurrent function instance gets its own pool against Atlas.
 *
 * `serverSelectionTimeoutMS` must stay well below the Vercel function
 * timeout: with the 30s driver default, a slow Atlas primary election
 * outlives the function, the runtime kills it, and pending operations fail
 * with `MongoTopologyClosedError`. Failing fast lets the next request retry
 * on a fresh client instead.
 */
export function getMongoClient(): MongoClient {
  globalForMongo.bookNookMongoClient ??= new MongoClient(mongoUri, {
    appName: "booknook-client",
    maxPoolSize: 10,
    minPoolSize: 0,
    maxIdleTimeMS: 60_000,
    connectTimeoutMS: 5_000,
    serverSelectionTimeoutMS: 5_000,
    retryWrites: true,
  })

  return globalForMongo.bookNookMongoClient
}

export async function getDatabase() {
  const client = getMongoClient()

  globalForMongo.bookNookMongoClientPromise ??= client.connect().catch((error: unknown) => {
    // A rejected connect must not poison this warm instance: drop the cached
    // client/promise so the next request builds a fresh topology and retries.
    globalForMongo.bookNookMongoClientPromise = undefined
    if (globalForMongo.bookNookMongoClient === client) {
      globalForMongo.bookNookMongoClient = undefined
    }
    throw error
  })

  return (await globalForMongo.bookNookMongoClientPromise).db("booknook")
}
