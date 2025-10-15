import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

// Demo user database - in production, this would be a real database
const DEMO_USERS = {
  admin: [{ email: "admin@logitrack.com", password: "admin123", name: "Admin User", role: "admin" }],
  employee: [{ email: "employee@logitrack.com", password: "emp123", name: "John Driver", role: "employee" }],
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, role } = body

    if (!email || !password || !role) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate role
    if (role !== "admin" && role !== "employee") {
      return NextResponse.json({ error: "Invalid role" }, { status: 400 })
    }

    // For demo purposes, accept any email/password OR check against demo users
    const demoUsers = DEMO_USERS[role as keyof typeof DEMO_USERS]
    const user = demoUsers.find((u) => u.email === email && u.password === password)

    // Accept any credentials for demo, but use demo user data if available
    const authenticatedUser = user || {
      email,
      name: email.split("@")[0],
      role,
    }

    // Create session data
    const sessionData = {
      email: authenticatedUser.email,
      name: authenticatedUser.name,
      role: authenticatedUser.role,
      loginTime: new Date().toISOString(),
    }

    // Set session cookie (in production, use encrypted JWT or session store)
    const cookieStore = await cookies()
    cookieStore.set("logistics_session", JSON.stringify(sessionData), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24, // 24 hours
      path: "/",
    })

    return NextResponse.json({
      success: true,
      user: {
        email: authenticatedUser.email,
        name: authenticatedUser.name,
        role: authenticatedUser.role,
      },
    })
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
