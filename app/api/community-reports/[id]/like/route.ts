import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { getUser } from "@/lib/auth"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const reportId = Number.parseInt(params.id)

    // Check if user already liked this report
    const existingLike = await sql`
      SELECT * FROM report_likes 
      WHERE report_id = ${reportId} AND user_id = ${user.id} AND report_type = 'community'
    `

    if (existingLike.length > 0) {
      // Unlike: Remove the like
      await sql`
        DELETE FROM report_likes 
        WHERE report_id = ${reportId} AND user_id = ${user.id} AND report_type = 'community'
      `

      // Decrement like count
      await sql`
        UPDATE community_reports 
        SET likes = GREATEST(likes - 1, 0)
        WHERE id = ${reportId}
      `

      // Get updated count
      const updated = await sql`SELECT likes FROM community_reports WHERE id = ${reportId}`

      return NextResponse.json({
        liked: false,
        likes: updated[0]?.likes || 0,
      })
    } else {
      // Like: Add the like
      await sql`
        INSERT INTO report_likes (report_id, user_id, report_type, created_at)
        VALUES (${reportId}, ${user.id}, 'community', NOW())
      `

      // Increment like count
      await sql`
        UPDATE community_reports 
        SET likes = likes + 1
        WHERE id = ${reportId}
      `

      // Get updated count
      const updated = await sql`SELECT likes FROM community_reports WHERE id = ${reportId}`

      return NextResponse.json({
        liked: true,
        likes: updated[0]?.likes || 0,
      })
    }
  } catch (error) {
    console.error("[v0] Error toggling like:", error)
    return NextResponse.json({ error: "Failed to toggle like" }, { status: 500 })
  }
}

// GET endpoint to check if user liked a report
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUser()
    if (!user) {
      return NextResponse.json({ liked: false })
    }

    const reportId = Number.parseInt(params.id)

    const existingLike = await sql`
      SELECT * FROM report_likes 
      WHERE report_id = ${reportId} AND user_id = ${user.id} AND report_type = 'community'
    `

    return NextResponse.json({ liked: existingLike.length > 0 })
  } catch (error) {
    console.error("[v0] Error checking like status:", error)
    return NextResponse.json({ liked: false })
  }
}
