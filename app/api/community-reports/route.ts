import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { getUser } from "@/lib/auth"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")

    let reports
    if (category) {
      reports = await sql`SELECT * FROM community_reports WHERE category = ${category} ORDER BY created_at DESC`
    } else {
      reports = await sql`SELECT * FROM community_reports ORDER BY created_at DESC`
    }

    return NextResponse.json({ reports })
  } catch (error) {
    console.error("[v0] Error fetching community reports:", error)
    return NextResponse.json({ error: "Failed to fetch reports" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { location, city, country, category, title, description } = body

    if (!location || !category || !title || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const result = await sql`
      INSERT INTO community_reports (user_id, user_name, location, city, country, category, title, description, likes, comment_count, verified, created_at)
      VALUES (${user.id}, ${user.name}, ${location}, ${city || "Unknown"}, ${country || "Unknown"}, ${category}, ${title}, ${description}, 0, 0, false, NOW())
      RETURNING *
    `

    return NextResponse.json({ report: result[0] }, { status: 201 })
  } catch (error) {
    console.error("[v0] Error creating community report:", error)
    return NextResponse.json({ error: "Failed to create report" }, { status: 500 })
  }
}
