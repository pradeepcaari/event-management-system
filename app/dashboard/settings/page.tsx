"use client"

import { FadeIn, AnimatedCard } from "@/components/animated-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SettingsPage() {
  return (
    <div className="p-6 sm:p-8">
      <FadeIn>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>
      </FadeIn>

      <div className="max-w-2xl space-y-6">
        <AnimatedCard className="p-6">
          <h2 className="text-xl font-bold mb-4">Profile Information</h2>
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue="Alex Johnson" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" defaultValue="alex.johnson@university.edu" disabled />
            </div>
            <Button>Save Changes</Button>
          </div>
        </AnimatedCard>

        <AnimatedCard className="p-6 border-destructive/20">
          <h2 className="text-xl font-bold text-destructive mb-4">Danger Zone</h2>
          <p className="text-sm text-muted-foreground mb-4">Once you delete your account, there is no going back. Please be certain.</p>
          <Button variant="destructive">Delete Account</Button>
        </AnimatedCard>
      </div>
    </div>
  )
}
