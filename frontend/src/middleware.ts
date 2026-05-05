import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Routes that require a logged-in user. URLs here — NOT folder paths.
// Note: (account) is a route group, so the URLs are /orders, /wishlist, /profile
// (no /account prefix in the actual URL).
const PROTECTED_PREFIXES = [
  '/orders',
  '/wishlist',
  '/profile',
  '/admin',
  '/salesmen',
  '/dealers',
  '/partners',
]

// Public pages inside otherwise-protected prefixes (registration flows).
// Checked BEFORE protected prefixes so unauthenticated users can still sign up.
const PUBLIC_EXCEPTIONS = [
  '/partners/join', // Spec 3.1 — partner registration
  '/dealers/signup', // Spec 4.1 — dealer registration
]

// Middleware only checks cookie PRESENCE. Express validates the actual JWT.
// This is a UX gate, not a security boundary.
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Always allow exception routes (registration flows)
  if (PUBLIC_EXCEPTIONS.some((p) => pathname === p || pathname.startsWith(p + '/'))) {
    return NextResponse.next()
  }

  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(prefix + '/'),
  )

  if (!isProtected) return NextResponse.next()

  const hasAccessToken = request.cookies.has('access_token')

  if (!hasAccessToken) {
    const loginPath = pathname.startsWith('/admin') ? '/admin-login' : '/login'
    const loginUrl = new URL(loginPath, request.url)
    loginUrl.searchParams.set('from', pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

// Skip middleware for static assets. API routes go to Express via Nginx
// in production, so they don't reach Next.js middleware anyway.
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp)$).*)'],
}
