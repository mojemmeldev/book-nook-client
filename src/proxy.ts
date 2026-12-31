import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'
import { auth } from './lib/auth'

// This function can be marked `async` if using `await` inside
export async function proxy(request: NextRequest) {
    const session = await auth.api.getSession({
        headers: request.headers,
    })

    const user = session?.user
    if (!user) {
        // Store the original URL so we can send the user back after sign-in
        const signInUrl = new URL('/login', request.url)
        const nextPath = `${request.nextUrl.pathname}${request.nextUrl.search}`
        signInUrl.searchParams.set('callbackUrl', nextPath)
        return NextResponse.redirect(signInUrl)
    }

    // Authenticated — let the request through (do NOT redirect to /home)
    return NextResponse.next()
}

export const config = {
    matcher: [
    "/my-borrows/:path*",
    "/my-books/:path*",
    "/add-book/:path*",
    // Book details is a private route, but /books (the list) stays public.
    "/books/:id",
  ],
}