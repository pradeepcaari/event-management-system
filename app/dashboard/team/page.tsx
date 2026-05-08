"use client"

import { FadeIn, AnimatedCard } from "@/components/animated-card"
import { Users, UserPlus, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TeamPage() {
  return (
    <div className="p-6 sm:p-8">
      <FadeIn>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">My Team</h1>
          <p className="text-muted-foreground">Manage your team members and collaborations</p>
        </div>
      </FadeIn>

      <div className="grid gap-6 lg:grid-cols-3">
        <AnimatedCard className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Team: Code Crusaders</h2>
            <Button size="sm" variant="outline">Edit Name</Button>
          </div>
          
          <div className="space-y-4">
            {[
              { name: "Alex Johnson", role: "Team Leader", email: "alex.j@uni.edu" },
              { name: "Sarah Smith", role: "Developer", email: "sarah.s@uni.edu" },
              { name: "Mike Ross", role: "Designer", email: "mike.r@uni.edu" },
            ].map((member, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.role}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground hidden sm:block">{member.email}</p>
              </div>
            ))}
          </div>
        </AnimatedCard>

        <div className="space-y-6">
          <AnimatedCard className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <UserPlus className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold">Invite Member</h3>
              <p className="text-sm text-muted-foreground mt-2 mb-6">Send an invitation to join your team</p>
              <Button className="w-full">
                <Mail className="mr-2 h-4 w-4" />
                Invite via Email
              </Button>
            </div>
          </AnimatedCard>
        </div>
      </div>
    </div>
  )
}
