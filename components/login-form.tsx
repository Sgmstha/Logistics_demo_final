"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/lib/auth-context"
import { Truck, Shield, User } from "lucide-react"

type UserRole = "admin" | "employee"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!selectedRole) {
      setError("Please select a role")
      return
    }

    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }

    setIsLoading(true)

    try {
      const success = await login(email, password, selectedRole)
      if (success) {
        // Redirect based on role
        if (selectedRole === "admin") {
          router.push("/admin")
        } else {
          router.push("/employee")
        }
      } else {
        setError("Invalid credentials")
      }
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md space-y-6">
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Truck className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold tracking-tight">LogiTrack</h1>
        </div>
        <p className="text-muted-foreground text-balance">Unified logistics platform for enterprise operations</p>
      </div>

      {!selectedRole ? (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-center">Select Your Role</h2>
          <div className="grid gap-4">
            <Card
              className="cursor-pointer transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/20"
              onClick={() => setSelectedRole("admin")}
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Admin Login</CardTitle>
                    <CardDescription>Access admin dashboard and controls</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card
              className="cursor-pointer transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/20"
              onClick={() => setSelectedRole("employee")}
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Employee Login</CardTitle>
                    <CardDescription>Access employee portal and tasks</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </div>
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {selectedRole === "admin" ? (
                <>
                  <Shield className="h-5 w-5 text-primary" />
                  Admin Login
                </>
              ) : (
                <>
                  <User className="h-5 w-5 text-primary" />
                  Employee Login
                </>
              )}
            </CardTitle>
            <CardDescription>Enter your credentials to access the {selectedRole} portal</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={() => setSelectedRole(null)} className="flex-1">
                  Back
                </Button>
                <Button type="submit" disabled={isLoading} className="flex-1 bg-primary hover:bg-primary/90">
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="text-xs text-center text-muted-foreground space-y-1">
        <p className="font-medium">Demo Mode - Test Credentials:</p>
        <p>Admin: admin@logitrack.com / admin123</p>
        <p>Employee: employee@logitrack.com / emp123</p>
        <p className="text-muted-foreground/70">(or use any email/password)</p>
      </div>
    </div>
  )
}
