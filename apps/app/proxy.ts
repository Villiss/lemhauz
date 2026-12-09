import { NextResponse, type NextRequest } from "next/server"
import { getSessionCookie } from "better-auth/cookies"

const publicPaths = ["/login"]

// Browser uploads go straight to R2 with signed URLs, so its origin must be reachable from scripts.
const storageOrigin = process.env.R2_ENDPOINT ? new URL(process.env.R2_ENDPOINT).origin : ""

// Fresh nonce per request: only scripts/styles Next.js renders with it may run (XSS defence in depth).
function buildContentSecurityPolicy(nonce: string) {
  const isDev = process.env.NODE_ENV === "development"
  return `
    default-src 'self';
    script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""};
    style-src 'self' 'nonce-${nonce}';
    img-src 'self' blob: data:;
    font-src 'self';
    connect-src 'self' ${storageOrigin};
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    ${isDev ? "" : "upgrade-insecure-requests;"}
  `
    .replace(/\s{2,}/g, " ")
    .trim()
}

export function proxy(request: NextRequest) {
  const isPublicPath = publicPaths.includes(request.nextUrl.pathname)
  // Optimistic only: no cookie → straight to login. Pages still verify the session on the server.
  if (!isPublicPath && !getSessionCookie(request)) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  const nonce = Buffer.from(crypto.randomUUID()).toString("base64")
  const contentSecurityPolicy = buildContentSecurityPolicy(nonce)

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-nonce", nonce)
  requestHeaders.set("Content-Security-Policy", contentSecurityPolicy)

  const response = NextResponse.next({ request: { headers: requestHeaders } })
  response.headers.set("Content-Security-Policy", contentSecurityPolicy)
  return response
}

export const config = {
  matcher: [
    {
      source: "/((?!api/|_next/static|_next/image|favicon.ico|robots.txt).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
}
