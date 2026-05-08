"use client"

import { FadeIn, AnimatedCard } from "@/components/animated-card"
import { Users, Search, Filter, MoreVertical, Shield, UserCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const participants = [
  { id: "P001", name: "Alex Johnson", email: "alex.j@uni.edu", events: 4, status: "Verified" },
  { id: "P002", name: "Sarah Smith", email: "sarah.s@uni.edu", events: 2, status: "Verified" },
  { id: "P003", name: "Mike Ross", email: "mike.r@uni.edu", events: 3, status: "Pending" },
  { id: "P004", name: "Emma Watson", email: "emma.w@uni.edu", events: 5, status: "Verified" },
  { id: "P005", name: "David Miller", email: "david.m@uni.edu", events: 1, status: "Verified" },
]

export default function ParticipantsPage() {
  return (
    <div className="p-6 sm:p-8">
      <FadeIn>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Participants Management</h1>
            <p className="text-muted-foreground">Monitor and manage all fest registrants</p>
          </div>
          <Button className="glow-primary">
            <UserCheck className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>
      </FadeIn>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search participants..." className="pl-10" />
        </div>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          Filters
        </Button>
      </div>

      <AnimatedCard className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border/50 bg-muted/30">
                <th className="px-6 py-4 text-sm font-semibold">Participant</th>
                <th className="px-6 py-4 text-sm font-semibold">Email</th>
                <th className="px-6 py-4 text-sm font-semibold">Registered Events</th>
                <th className="px-6 py-4 text-sm font-semibold">Status</th>
                <th className="px-6 py-4 text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {participants.map((p) => (
                <tr key={p.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary text-xs">
                        {p.name.charAt(0)}
                      </div>
                      <span className="font-medium">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{p.email}</td>
                  <td className="px-6 py-4 text-sm">{p.events}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                      p.status === "Verified" ? "bg-green-500/20 text-green-400" : "bg-amber-500/20 text-amber-400"
                    }`}>
                      <Shield className="h-3 w-3" />
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AnimatedCard>
    </div>
  )
}
