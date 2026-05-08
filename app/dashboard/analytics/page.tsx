"use client"

import { FadeIn, AnimatedCard } from "@/components/animated-card"
import { BarChart3, TrendingUp, Users, Ticket, DollarSign, Calendar } from "lucide-react"
import { StatsGrid } from "@/components/stats-cards"

const adminStats = [
  { title: "Total Events", value: 52, change: 8, changeLabel: "new this week", icon: Calendar, iconColor: "text-blue-400" },
  { title: "Participants", value: 3847, change: 12, changeLabel: "registrations today", icon: Users, iconColor: "text-pink-400" },
  { title: "Tickets Issued", value: 2156, change: 156, changeLabel: "today", icon: Ticket, iconColor: "text-green-400" },
  { title: "Revenue", value: "$45.2K", change: 23, changeLabel: "vs last fest", icon: DollarSign, iconColor: "text-amber-400" },
]

export default function AnalyticsPage() {
  return (
    <div className="p-6 sm:p-8">
      <FadeIn>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Analytics Overview</h1>
          <p className="text-muted-foreground">Deep dive into fest performance and registration trends</p>
        </div>
      </FadeIn>

      <StatsGrid stats={adminStats} />

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <AnimatedCard className="p-6 h-[400px] flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <BarChart3 className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-xl font-bold">Registration Trends</h3>
          <p className="text-muted-foreground mt-2">Interactive charts visualization will appear here.</p>
          <div className="mt-8 w-full h-32 flex items-end justify-center gap-2">
            {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
              <div 
                key={i} 
                className="w-8 bg-primary/40 rounded-t-md animate-pulse" 
                style={{ height: `${h}%` }} 
              />
            ))}
          </div>
        </AnimatedCard>

        <AnimatedCard className="p-6 h-[400px] flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
            <TrendingUp className="h-8 w-8 text-accent" />
          </div>
          <h3 className="text-xl font-bold">Revenue Insights</h3>
          <p className="text-muted-foreground mt-2">Financial analytics and ticket sales breakdown.</p>
          <div className="mt-8 w-full h-32 flex items-center justify-center">
             <div className="w-full max-w-xs h-1 bg-muted rounded-full relative">
                <div className="absolute inset-y-0 left-0 w-3/4 bg-accent rounded-full shadow-[0_0_15px_var(--accent)]" />
             </div>
          </div>
          <p className="mt-4 text-sm font-medium">75% of goal reached</p>
        </AnimatedCard>
      </div>
    </div>
  )
}
