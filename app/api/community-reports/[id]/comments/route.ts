import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { getUser } from "@/lib/auth"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const reportId = Number.parseInt(params.id)

    const comments = await sql`
      SELECT 
        c.id,
        c.comment,
        c.user_name,
        c.created_at
      FROM comments c
      WHERE c.report_id = ${reportId}
        AND c.report_type = 'community'
      ORDER BY c.created_at DESC
    `

    return NextResponse.json(comments)
  } catch (error) {
    console.error("Error fetching comments:", error)
    return NextResponse.json({ error: "Failed to fetch comments" }, { status: 500 })
  }
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const reportId = Number.parseInt(params.id)
    const { comment } = await request.json()

    if (!comment || comment.trim() === "") {
      return NextResponse.json({ error: "Comment text is required" }, { status: 400 })
    }

    const result = await sql`
      INSERT INTO comments (report_id, report_type, user_name, comment)
      VALUES (${reportId}, 'community', ${user.name}, ${comment})
      RETURNING *
    `

    // Update comment count for the report
    await sql`
      UPDATE community_reports
      SET comment_count = comment_count + 1
      WHERE id = ${reportId}
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error("Error adding comment:", error)
    return NextResponse.json({ error: "Failed to add comment" }, { status: 500 })
  }
}
