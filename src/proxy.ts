import type { NextRequest } from 'next/server'
import { auth } from './lib/auth'

// This function can be marked `async` if using `await` inside
export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: request.headers,
  })

  console.log(session, "Session found:", Boolean(session))
  const user = session?.user
  if (!user) {
     return Response.redirect(new URL('/login', request.url))
  }
}
export const config = {
  matcher: ['/my-books','/books/add', '/my-borrows'],
}