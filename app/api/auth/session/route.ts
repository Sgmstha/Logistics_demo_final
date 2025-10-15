import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function GET() {
  try {
    const cookieStore = await cookies()
    const sessionCookie = cookieStore.get("logistics_session")

    if (!sessionCookie) {
      return NextResponse.json({ user: null })
    }

    const sessionData = JSON.parse(sessionCookie.value)

    return NextResponse.json({
      user: {
        email: sessionData.email,
        name: sessionData.name,
        role: sessionData.role,
      },
    })
  } catch (error) {
    console.error("[v0] Session check error:", error)
    return NextResponse.json({ user: null })
  }
}
