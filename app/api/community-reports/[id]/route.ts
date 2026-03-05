import { getUser } from "@/lib/auth"
import { neon } from "@neondatabase/serverless"
import { NextResponse } from "next/server"

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const reportId = Number.parseInt(params.id)
    const sql = neon(process.env.DATABASE_URL!)

    // Check if the report belongs to the current user
    const report = await sql`
      SELECT user_id FROM community_reports WHERE id = ${reportId}
    `

    if (report.length === 0) {
      return NextResponse.json({ error: "Report not found" }, { status: 404 })
    }

    if (report[0].user_id !== user.id) {
      return NextResponse.json({ error: "You can only delete your own reports" }, { status: 403 })
    }

    // Delete associated likes and comments first (foreign key constraints)
    await sql`DELETE FROM comments WHERE report_id = ${reportId} AND report_type = 'community'`
    await sql`DELETE FROM report_likes WHERE report_id = ${reportId} AND report_type = 'community'`

    // Delete the report
    await sql`DELETE FROM community_reports WHERE id = ${reportId}`

    return NextResponse.json({ success: true, message: "Report deleted successfully" })
  } catch (error) {
    console.error("[v0] Error deleting community report:", error)
    return NextResponse.json({ error: "Failed to delete report" }, { status: 500 })
  }
}
