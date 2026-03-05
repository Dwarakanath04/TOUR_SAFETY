"use server"

import { neon } from "@neondatabase/serverless"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

const sql = neon(process.env.DATABASE_URL!)

// Simple password hashing (in production, use bcrypt)
function hashPassword(password: string): string {
  // This is a simple hash for demo purposes
  // In production, use bcrypt or similar
  return Buffer.from(password).toString("base64")
}

function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash
}

function generateSessionToken(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export async function register(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string
  const fullName = formData.get("fullName") as string

  if (!email || !password || !fullName) {
    return { error: "All fields are required" }
  }

  // Check if user already exists
  const existingUser = await sql`
    SELECT id FROM users WHERE email = ${email}
  `

  if (existingUser.length > 0) {
    return { error: "Email already registered" }
  }

  // Create user
  const passwordHash = hashPassword(password)
  const result = await sql`
    INSERT INTO users (email, password_hash, full_name)
    VALUES (${email}, ${passwordHash}, ${fullName})
    RETURNING id, email, full_name
  `

  const user = result[0]

  // Create session
  const sessionToken = generateSessionToken()
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days

  await sql`
    INSERT INTO sessions (user_id, session_token, expires_at)
    VALUES (${user.id}, ${sessionToken}, ${expiresAt})
  `

  // Set cookie
  ;(await cookies()).set("session", sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: expiresAt,
    sameSite: "lax",
    path: "/",
  })

  redirect("/")
}

export async function login(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  if (!email || !password) {
    return { error: "Email and password are required" }
  }

  // Find user
  const users = await sql`
    SELECT id, email, password_hash, full_name FROM users WHERE email = ${email}
  `

  if (users.length === 0) {
    return { error: "Invalid email or password" }
  }

  const user = users[0]

  // Verify password
  if (!verifyPassword(password, user.password_hash)) {
    return { error: "Invalid email or password" }
  }

  // Create session
  const sessionToken = generateSessionToken()
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days

  await sql`
    INSERT INTO sessions (user_id, session_token, expires_at)
    VALUES (${user.id}, ${sessionToken}, ${expiresAt})
  `

  // Set cookie
  ;(await cookies()).set("session", sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: expiresAt,
    sameSite: "lax",
    path: "/",
  })

  redirect("/")
}

export async function logout() {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get("session")?.value

  if (sessionToken) {
    // Delete session from database
    await sql`DELETE FROM sessions WHERE session_token = ${sessionToken}`
  }

  // Clear cookie
  cookieStore.delete("session")
  redirect("/")
}

export async function getCurrentUser() {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get("session")?.value

  if (!sessionToken) {
    return null
  }

  // Get session and user
  const sessions = await sql`
    SELECT s.user_id, s.expires_at, u.id, u.email, u.full_name, u.phone, u.bio, u.location, u.avatar_url
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.session_token = ${sessionToken}
    AND s.expires_at > NOW()
  `

  if (sessions.length === 0) {
    // Invalid or expired session
    cookieStore.delete("session")
    return null
  }

  const session = sessions[0]
  return {
    id: session.id,
    email: session.email,
    fullName: session.full_name,
    phone: session.phone,
    bio: session.bio,
    location: session.location,
    avatarUrl: session.avatar_url,
  }
}

export async function updateProfile(formData: FormData) {
  const user = await getCurrentUser()
  if (!user) {
    return { error: "Not authenticated" }
  }

  const fullName = formData.get("fullName") as string
  const phone = formData.get("phone") as string
  const bio = formData.get("bio") as string
  const location = formData.get("location") as string

  await sql`
    UPDATE users
    SET full_name = ${fullName},
        phone = ${phone},
        bio = ${bio},
        location = ${location},
        updated_at = NOW()
    WHERE id = ${user.id}
  `

  return { success: true }
}

export async function getUser() {
  const user = await getCurrentUser()
  if (!user) {
    return null
  }

  // Return user with 'name' property for community reports
  return {
    id: user.id,
    email: user.email,
    name: user.fullName,
    fullName: user.fullName,
    phone: user.phone,
    bio: user.bio,
    location: user.location,
    avatarUrl: user.avatarUrl,
  }
}
