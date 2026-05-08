"use client"

import { useEffect, useState } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { AIChatbot } from "@/components/ai-chatbot"

interface User {
  name: string
  email: string
  role: "admin" | "participant"
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for user session
    const userData = sessionStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      // Default to demo participant for preview
      setUser({
        name: "Demo User",
        email: "demo@university.edu",
        role: "participant"
      })
    }
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar
        userRole={user.role}
        userName={user.name}
        userEmail={user.email}
      />
      <main className="flex-1 pt-16 lg:pt-0">
        {children}
      </main>
      <AIChatbot />
    </div>
  )
}
