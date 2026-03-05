import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { getCurrentUser } from "@/lib/auth"

const sql = neon(process.env.DATABASE_URL!)

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Check if the report belongs to the user
    const checkResult = await sql`
      SELECT user_id FROM scam_reports WHERE id = ${Number.parseInt(id)}
    `

    if (checkResult.length === 0) {
      return NextResponse.json({ error: "Report not found" }, { status: 404 })
    }

    if (checkResult[0].user_id !== user.id) {
      return NextResponse.json({ error: "You can only delete your own reports" }, { status: 403 })
    }

    // Delete the report
    await sql`DELETE FROM scam_reports WHERE id = ${Number.parseInt(id)}`

    return NextResponse.json({ message: "Report deleted successfully" })
  } catch (error) {
    console.error("Error deleting scam report:", error)
    return NextResponse.json({ error: "Failed to delete report" }, { status: 500 })
  }
}
