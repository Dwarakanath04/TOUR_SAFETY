import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function proxy(request: NextRequest) {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get("session")?.value

  // Protected routes that require authentication
  const protectedPaths = [
    "/profile",
    "/scam-map",
    "/emergency",
    "/fare-calculator",
    "/community",
    "/chatroom",
    "/alerts",
    "/price-checker",
    "/location-services",
    "/secure-payments",
    "/tour-guides",
  ]

  // Check if current path is protected
  const isProtectedPath = protectedPaths.some((path) => request.nextUrl.pathname.startsWith(path))

  if (isProtectedPath && sessionToken) {
    // Verify session is valid
    try {
      const sessions = await sql`
        SELECT expires_at FROM sessions 
        WHERE session_token = ${sessionToken}
        AND expires_at > NOW()
      `

      if (sessions.length === 0) {
        // Invalid or expired session, redirect to login
        cookieStore.delete("session")
        return NextResponse.redirect(new URL("/auth/login", request.url))
      }
    } catch (error) {
      console.error("Session verification error:", error)
    }
  } else if (isProtectedPath && !sessionToken) {
    // No session, redirect to login
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
