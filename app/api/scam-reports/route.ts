import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { getUser } from "@/lib/auth"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const severity = searchParams.get("severity")

    let reports
    if (severity) {
      reports = await sql`SELECT * FROM scam_reports WHERE severity = ${severity} ORDER BY created_at DESC`
    } else {
      reports = await sql`SELECT * FROM scam_reports ORDER BY created_at DESC`
    }

    return NextResponse.json({ reports })
  } catch (error) {
    console.error("[v0] Error fetching scam reports:", error)
    return NextResponse.json({ error: "Failed to fetch reports" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized - Please log in to report scams" }, { status: 401 })
    }

    const body = await request.json()
    const { location, city, country, scam_type, severity, description, latitude, longitude } = body

    if (!location || !scam_type || !severity || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const result = await sql`
      INSERT INTO scam_reports (location, city, country, scam_type, severity, description, latitude, longitude, report_count, user_id, user_name, created_at)
      VALUES (${location}, ${city || "Unknown"}, ${country || "Unknown"}, ${scam_type}, ${severity}, ${description}, ${latitude}, ${longitude}, 1, ${user.id}, ${user.name}, NOW())
      RETURNING *
    `

    return NextResponse.json({ report: result[0] }, { status: 201 })
  } catch (error) {
    console.error("[v0] Error creating scam report:", error)
    return NextResponse.json({ error: "Failed to create report" }, { status: 500 })
  }
}
