"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Shield, 
  ArrowRight,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ThemeToggle } from "@/components/theme-toggle"

// Hardcoded admin credentials (in real app, use proper auth)
const ADMIN_EMAIL = "admin@collegefest.com"
const ADMIN_PASSWORD = "admin123"

export default function AdminLoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Check credentials
    if (formData.email === ADMIN_EMAIL && formData.password === ADMIN_PASSWORD) {
      sessionStorage.setItem("user", JSON.stringify({
        name: "Admin",
        email: ADMIN_EMAIL,
        role: "admin"
      }))
      router.push("/dashboard")
    } else {
      setError("Invalid email or password. Please try again.")
    }

    setIsLoading(false)
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background p-4">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-mesh opacity-50" />
      <motion.div
        className="fixed left-1/4 top-1/4 h-64 w-64 rounded-full bg-destructive/10 blur-3xl sm:h-96 sm:w-96"
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />
      <motion.div
        className="fixed bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-primary/20 blur-3xl sm:h-96 sm:w-96"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      />

      {/* Theme Toggle */}
      <div className="fixed right-4 top-4 z-50">
        <ThemeToggle />
      </div>

      {/* Back to Home */}
      <Link
        href="/"
        className="fixed left-4 top-4 z-50 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <Shield className="h-4 w-4" />
        <span className="hidden sm:inline">Back to Home</span>
      </Link>

      {/* Admin Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="glass-card rounded-2xl p-6 sm:p-8">
          {/* Admin Badge */}
          <div className="mb-6 flex justify-center">
            <motion.div
              className="flex items-center gap-2 rounded-full bg-destructive/10 px-4 py-1.5"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <Shield className="h-4 w-4 text-destructive" />
              <span className="text-sm font-medium text-destructive">Admin Access Only</span>
            </motion.div>
          </div>

          {/* Header */}
          <div className="mb-6 text-center sm:mb-8">
            <motion.div
              className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-destructive/20 to-primary/20 sm:h-16 sm:w-16"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <Shield className="h-7 w-7 text-foreground sm:h-8 sm:w-8" />
            </motion.div>
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Admin Portal</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Secure access for event administrators
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm text-foreground">Admin Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@collegefest.com"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="h-11 bg-secondary/50 pl-10"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm text-foreground">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter admin password"
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  className="h-11 bg-secondary/50 pl-10 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="h-11 w-full bg-gradient-to-r from-destructive/80 to-primary/80 hover:from-destructive hover:to-primary"
              disabled={isLoading}
            >
              {isLoading ? (
                <motion.div
                  className="h-5 w-5 rounded-full border-2 border-primary-foreground border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                />
              ) : (
                <>
                  Access Admin Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          {/* Demo Credentials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 rounded-lg bg-muted/50 p-4"
          >
            <p className="mb-2 text-xs font-medium text-muted-foreground">Demo Credentials:</p>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p><span className="font-medium">Email:</span> admin@collegefest.com</p>
              <p><span className="font-medium">Password:</span> admin123</p>
            </div>
          </motion.div>

          {/* Participant Login Link */}
          <div className="mt-6 border-t border-border pt-6 text-center">
            <p className="text-xs text-muted-foreground">
              Not an admin?{" "}
              <Link href="/login" className="text-primary hover:underline">
                Participant Login
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
