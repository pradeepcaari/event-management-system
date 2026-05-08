"use client"

import { useEffect, useState } from "react"
import { Calendar, Users, Ticket, Trophy, Clock, ArrowRight, BarChart3, Bell, QrCode } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FadeIn, StaggerContainer } from "@/components/animated-card"
import { StatsGrid } from "@/components/stats-cards"
import { EventCard, type EventData } from "@/components/event-card"
import { QRTicket, type TicketData } from "@/components/qr-ticket"
import { Leaderboard } from "@/components/leaderboard"
import { Announcements, type Announcement } from "@/components/announcements"
import { motion } from "framer-motion"

interface User {
  name: string
  email: string
  role: "admin" | "participant"
}

// Mock data for participants
const participantStats = [
  { title: "Registered Events", value: 4, change: 25, changeLabel: "from last week", icon: Calendar, iconColor: "text-blue-400" },
  { title: "Team Members", value: 5, change: 2, changeLabel: "new members", icon: Users, iconColor: "text-pink-400" },
  { title: "Tickets", value: 4, changeLabel: "active tickets", icon: Ticket, iconColor: "text-green-400" },
  { title: "Points", value: 1250, change: 15, changeLabel: "rank improvement", icon: Trophy, iconColor: "text-amber-400" },
]

// Mock data for admin
const adminStats = [
  { title: "Total Events", value: 52, change: 8, changeLabel: "new this week", icon: Calendar, iconColor: "text-blue-400" },
  { title: "Participants", value: 3847, change: 12, changeLabel: "registrations today", icon: Users, iconColor: "text-pink-400" },
  { title: "Tickets Issued", value: 2156, change: 156, changeLabel: "today", icon: QrCode, iconColor: "text-green-400" },
  { title: "Revenue", value: "$45.2K", change: 23, changeLabel: "vs last fest", icon: BarChart3, iconColor: "text-amber-400" },
]

const mockEvents: EventData[] = [
  {
    id: "evt-001",
    title: "Tech Hackathon 2026",
    description: "48-hour coding challenge to build innovative solutions for real-world problems",
    category: "technical",
    date: "May 15, 2026",
    time: "9:00 AM",
    venue: "Tech Hub",
    maxParticipants: 200,
    currentParticipants: 156,
    teamSize: { min: 2, max: 4 },
    registrationDeadline: "May 14, 2026",
    prizePool: "$5,000",
    isRegistered: true,
    status: "upcoming",
  },
  {
    id: "evt-002",
    title: "Cultural Night",
    description: "Showcase your talent in music, dance, and drama performances",
    category: "cultural",
    date: "May 16, 2026",
    time: "6:00 PM",
    venue: "Main Auditorium",
    maxParticipants: 500,
    currentParticipants: 320,
    teamSize: { min: 1, max: 10 },
    registrationDeadline: "May 15, 2026",
    isRegistered: false,
    status: "upcoming",
  },
]

const mockTicket: TicketData = {
  id: "TKT-2026-001234",
  eventName: "Tech Hackathon 2026",
  eventDate: "May 15, 2026",
  eventTime: "9:00 AM - 9:00 AM (Next Day)",
  eventVenue: "Tech Hub, Building A",
  participantName: "Alex Johnson",
  participantEmail: "alex.johnson@university.edu",
  ticketType: "vip",
  teamName: "Code Crusaders",
}

const mockLeaderboard = [
  { rank: 1, previousRank: 2, teamName: "Binary Bandits", collegeName: "MIT", points: 2450, eventsWon: 5 },
  { rank: 2, previousRank: 1, teamName: "Code Crusaders", collegeName: "Stanford", points: 2380, eventsWon: 4 },
  { rank: 3, previousRank: 3, teamName: "Pixel Pirates", collegeName: "Berkeley", points: 2250, eventsWon: 4 },
  { rank: 4, previousRank: 5, teamName: "Data Dragons", collegeName: "Carnegie Mellon", points: 2100, eventsWon: 3 },
  { rank: 5, previousRank: 4, teamName: "Neural Knights", collegeName: "Caltech", points: 2050, eventsWon: 3 },
  { rank: 6, previousRank: 6, teamName: "Quantum Questers", collegeName: "Harvard", points: 1950, eventsWon: 3 },
  { rank: 7, previousRank: 8, teamName: "Cyber Centurions", collegeName: "Princeton", points: 1800, eventsWon: 2 },
]

const mockAnnouncements: Announcement[] = [
  {
    id: "ann-001",
    title: "Hackathon Venue Change",
    message: "The Tech Hackathon has been moved to Building A, Tech Hub due to increased registrations. Please check your tickets for updated venue information.",
    type: "urgent",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    isRead: false,
    author: "Event Committee",
  },
  {
    id: "ann-002",
    title: "Early Bird Registration Closing",
    message: "Last day to register with early bird discount! Get 20% off on premium tickets.",
    type: "warning",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    isRead: false,
    author: "Registration Team",
  },
  {
    id: "ann-003",
    title: "New Event Added: AI Workshop",
    message: "We have added a hands-on AI/ML workshop on May 18. Limited seats available!",
    type: "info",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    isRead: true,
    author: "Event Committee",
  },
  {
    id: "ann-004",
    title: "Food Court Now Open",
    message: "The food court near Main Auditorium is now accepting pre-orders. Beat the queue!",
    type: "success",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    isRead: true,
    author: "Facilities Team",
  },
]

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const userData = sessionStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      setUser({ name: "Demo User", email: "demo@university.edu", role: "participant" })
    }
  }, [])

  const isAdmin = user?.role === "admin"
  const userName = user?.name || "User"

  return (
    <div className="min-h-screen bg-background">
      {/* Background mesh */}
      <div className="fixed inset-0 bg-mesh opacity-30 pointer-events-none" />
      
      <div className="relative p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <FadeIn>
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                  <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>May 10, 2026 - 5 days until fest begins</span>
                </div>
                <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">
                  {isAdmin ? `Admin Dashboard` : `Welcome back, ${userName}!`}
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground">
                  {isAdmin 
                    ? "Manage events, participants, and monitor fest activities"
                    : "Here's what's happening with your fest activities"
                  }
                </p>
              </div>
              {isAdmin && (
                <div className="flex gap-2 mt-3 sm:mt-0">
                  <Button size="sm" variant="outline" className="text-xs sm:text-sm">
                    <Bell className="mr-1 h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden xs:inline">Send</span> Announcement
                  </Button>
                  <Button size="sm" className="text-xs sm:text-sm">
                    <Calendar className="mr-1 h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden xs:inline">Create</span> Event
                  </Button>
                </div>
              )}
            </div>
          </div>
        </FadeIn>

        {/* Urgent Announcement Banner */}
        <div className="mb-6 sm:mb-8">
          <Announcements
            announcements={mockAnnouncements}
            variant="banner"
          />
        </div>

        {/* Stats Grid */}
        <div className="mb-6 sm:mb-8">
          <StatsGrid stats={isAdmin ? adminStats : participantStats} />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-3">
          {/* Left Column - Events & Ticket */}
          <div className="space-y-6 sm:space-y-8 lg:col-span-2">
            {/* Events Section */}
            <section>
              <FadeIn>
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">
                    {isAdmin ? "Recent Events" : "Your Registered Events"}
                  </h2>
                  <Button variant="ghost" size="sm" asChild className="self-start sm:self-auto">
                    <Link href="/dashboard/events">
                      View All
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </FadeIn>

              <StaggerContainer className="grid gap-4 sm:grid-cols-2" staggerDelay={0.1}>
                {mockEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                  >
                    <EventCard
                      event={event}
                      delay={index * 0.1}
                      onRegister={(id) => console.log("Register:", id)}
                      onViewDetails={(id) => console.log("View:", id)}
                    />
                  </motion.div>
                ))}
              </StaggerContainer>
            </section>

            {/* Featured Event */}
            <section>
              <FadeIn>
                <h2 className="mb-4 text-lg sm:text-xl font-bold text-foreground">Featured Event</h2>
              </FadeIn>
              <EventCard
                event={mockEvents[0]}
                variant="featured"
                delay={0.2}
              />
            </section>

            {/* Ticket Section - Only for Participants */}
            {!isAdmin && (
              <section>
                <FadeIn>
                  <h2 className="mb-4 text-lg sm:text-xl font-bold text-foreground">Your Next Ticket</h2>
                </FadeIn>
                <QRTicket ticket={mockTicket} />
              </section>
            )}

            {/* Admin Quick Actions */}
            {isAdmin && (
              <section>
                <FadeIn>
                  <h2 className="mb-4 text-lg sm:text-xl font-bold text-foreground">Quick Actions</h2>
                </FadeIn>
                <div className="grid gap-4 sm:grid-cols-3">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card rounded-xl p-4 text-center cursor-pointer hover:bg-primary/5 transition-colors"
                  >
                    <QrCode className="mx-auto h-8 w-8 text-primary mb-2" />
                    <p className="font-medium text-foreground text-sm">Scan Tickets</p>
                    <p className="text-xs text-muted-foreground">Verify entry</p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card rounded-xl p-4 text-center cursor-pointer hover:bg-primary/5 transition-colors"
                  >
                    <Users className="mx-auto h-8 w-8 text-pink-400 mb-2" />
                    <p className="font-medium text-foreground text-sm">Manage Teams</p>
                    <p className="text-xs text-muted-foreground">View participants</p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-card rounded-xl p-4 text-center cursor-pointer hover:bg-primary/5 transition-colors"
                  >
                    <BarChart3 className="mx-auto h-8 w-8 text-green-400 mb-2" />
                    <p className="font-medium text-foreground text-sm">View Analytics</p>
                    <p className="text-xs text-muted-foreground">Fest insights</p>
                  </motion.div>
                </div>
              </section>
            )}
          </div>

          {/* Right Column - Leaderboard & Announcements */}
          <div className="space-y-6 sm:space-y-8">
            {/* Leaderboard */}
            <section>
              <Leaderboard
                entries={mockLeaderboard}
                highlightTeam="Code Crusaders"
              />
            </section>

            {/* Announcements */}
            <section>
              <Announcements
                announcements={mockAnnouncements}
                variant="full"
              />
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
