import { auth } from "@/lib/auth"; // path to your auth file
import { toNextJsHandler } from "better-auth/next-js";

export const { POST, GET } = toNextJsHandler(auth);

// Cold starts plus an Atlas primary election can take longer than Vercel's
// short default function timeout; without this the runtime kills the
// invocation mid-Mongo-operation and the driver reports a closed topology.
export const maxDuration = 60;
