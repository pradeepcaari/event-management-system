"use client"

import { useEffect, useState } from "react"
import { Calendar, Users, Ticket, Trophy, Clock, ArrowRight, BarChart3, Bell, QrCode, Star, LayoutGrid, History } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FadeIn, StaggerContainer } from "@/components/animated-card"
import { StatsGrid } from "@/components/stats-cards"
import { EventCard, type EventData } from "@/components/event-card"
import { QRTicket, type TicketData } from "@/components/qr-ticket"
import { Leaderboard } from "@/components/leaderboard"
import { motion } from "framer-motion"
import { EventDetailsDialog } from "@/components/event-details-dialog"

interface User {
  name: string
  email: string
  role: "admin" | "participant"
}

// Mock data
const participantStats = [
  { title: "Registrations", value: 4, change: 12, changeLabel: "growth", icon: Calendar, iconColor: "text-blue-400" },
  { title: "Team Rank", value: "#12", change: -2, changeLabel: "positions", icon: Trophy, iconColor: "text-amber-400" },
  { title: "Active Tickets", value: 2, icon: Ticket, iconColor: "text-green-400" },
  { title: "Fest Points", value: "1.2K", change: 15, changeLabel: "this week", icon: Star, iconColor: "text-purple-400" },
]

const adminStats = [
  { title: "Total Events", value: 52, change: 8, icon: Calendar, iconColor: "text-blue-400" },
  { title: "Live Participants", value: "3.8K", change: 12, icon: Users, iconColor: "text-pink-400" },
  { title: "Revenue", value: "$45K", change: 23, icon: BarChart3, iconColor: "text-green-400" },
  { title: "Check-ins", value: "1.2K", change: 5, icon: QrCode, iconColor: "text-amber-400" },
]

const mockEvents: EventData[] = [
  {
    id: "evt-001",
    title: "Tech Hackathon 2026",
    description: "Build the future of decentralized computing in this 48-hour intense coding sprint with top mentors.",
    category: "technical",
    date: "May 15, 2026",
    time: "09:00 AM",
    venue: "Innovation Hub",
    maxParticipants: 500,
    currentParticipants: 412,
    teamSize: { min: 2, max: 4 },
    registrationDeadline: "May 10, 2026",
    prizePool: "$10,000",
    isRegistered: true,
    status: "upcoming",
  },
  {
    id: "evt-002",
    title: "Battle of Bands",
    description: "The ultimate musical showdown. Show your skills and win the hearts of the crowd.",
    category: "cultural",
    date: "May 16, 2026",
    time: "06:00 PM",
    venue: "Main Stage",
    maxParticipants: 20,
    currentParticipants: 15,
    teamSize: { min: 3, max: 8 },
    registrationDeadline: "May 12, 2026",
    prizePool: "$2,500",
    isRegistered: false,
    status: "upcoming",
  },
  {
    id: "evt-003",
    title: "Esports Arena: Valorant",
    description: "Join the most competitive tactical shooter tournament in the city.",
    category: "gaming",
    date: "May 14, 2026",
    time: "10:00 AM",
    venue: "Gaming Zone",
    maxParticipants: 32,
    currentParticipants: 32,
    teamSize: { min: 5, max: 5 },
    registrationDeadline: "May 8, 2026",
    isRegistered: true,
    status: "registration_closed",
  },
  {
    id: "evt-004",
    title: "UI/UX Masterclass",
    description: "Learn professional design workflows from industry experts.",
    category: "workshop",
    date: "May 08, 2026",
    time: "02:00 PM",
    venue: "Design Lab",
    maxParticipants: 100,
    currentParticipants: 85,
    teamSize: { min: 1, max: 1 },
    registrationDeadline: "May 07, 2026",
    status: "completed",
  },
]

const mockTicket: TicketData = {
  id: "TKT-882-991",
  eventName: "Tech Hackathon 2026",
  eventDate: "May 15, 2026",
  eventTime: "09:00 AM",
  eventVenue: "Innovation Hub, Block B",
  participantName: "Pradeep Aari",
  participantEmail: "pradeep@uni.edu",
  ticketType: "vip",
  teamName: "Code Mavericks",
}

const mockLeaderboard = [
  { rank: 1, previousRank: 1, teamName: "Neural Knights", collegeName: "MIT Tech", points: 2840, eventsWon: 6 },
  { rank: 2, previousRank: 3, teamName: "Code Mavericks", collegeName: "Stanford IT", points: 2650, eventsWon: 5 },
  { rank: 3, previousRank: 2, teamName: "Pixel Wizards", collegeName: "Berkeley CS", points: 2420, eventsWon: 4 },
  { rank: 4, previousRank: 4, teamName: "Data Demons", collegeName: "Caltech", points: 2100, eventsWon: 3 },
  { rank: 5, previousRank: 6, teamName: "Cyber Sentinels", collegeName: "Harvard Eng", points: 1950, eventsWon: 3 },
]

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [events, setEvents] = useState<EventData[]>(mockEvents)

  useEffect(() => {
    const userData = sessionStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      setUser({ name: "Pradeep Aari", email: "pradeep@uni.edu", role: "participant" })
    }
  }, [])

  const handleViewDetails = (eventId: string) => {
    const event = events.find(e => e.id === eventId)
    if (event) {
      setSelectedEvent(event)
      setDetailsOpen(true)
    }
  }

  const handleRegister = (eventId: string) => {
    setEvents(prev => prev.map(event => 
      event.id === eventId 
        ? { ...event, isRegistered: true, currentParticipants: event.currentParticipants + 1 } 
        : event
    ))

    if (selectedEvent?.id === eventId) {
      setSelectedEvent(prev => prev ? { ...prev, isRegistered: true, currentParticipants: prev.currentParticipants + 1 } : null)
    }
  }

  const isAdmin = user?.role === "admin"
  const userName = user?.name || "User"

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.05),transparent)] pointer-events-none" />
      
      <div className="relative p-4 sm:p-6 lg:p-8 xl:p-10 max-w-[1600px] mx-auto space-y-8 sm:space-y-12 lg:space-y-16">
        {/* Top Navigation / Greeting */}
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-primary font-black uppercase tracking-[0.2em] text-[10px]">
                <LayoutGrid className="h-3 w-3" />
                <span>Command Center</span>
              </div>
              <h1 className="text-4xl font-black tracking-tighter text-foreground">
                {isAdmin ? "Admin Overview" : `Welcome, ${userName.split(' ')[0]}!`}
              </h1>
              <p className="text-muted-foreground text-sm font-medium">
                {isAdmin ? "System health and event metrics are optimal." : "You have 2 events starting in the next 48 hours."}
              </p>
            </div>

            <div className="flex items-center gap-3">
               <Button variant="outline" className="glass border-border h-12 px-6 font-bold text-foreground">
                 <Bell className="mr-2 h-4 w-4" /> Notifications
               </Button>
               {isAdmin && (
                 <Button className="glow-primary h-12 px-8 font-black uppercase tracking-widest text-xs" asChild>
                   <Link href="/dashboard/events/create">Create Event</Link>
                 </Button>
               )}
            </div>
          </div>
        </FadeIn>

        {/* Stats Section */}
        <StatsGrid stats={isAdmin ? adminStats : participantStats} />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-12">
          {/* Main Column */}
          <div className="xl:col-span-8 space-y-12 lg:space-y-16">
            
            {/* Featured Event Section */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-1.5 bg-primary rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tighter text-foreground">Prime Spotlight</h2>
                </div>
                <Button variant="ghost" size="sm" className="text-xs font-bold text-muted-foreground hover:text-foreground" asChild>
                  <Link href="/dashboard/events">All Events <ArrowRight className="ml-2 h-3 w-3" /></Link>
                </Button>
              </div>

              <EventCard
                event={events[0]}
                variant="featured"
                isAdmin={isAdmin}
                onViewDetails={handleViewDetails}
                onRegister={handleRegister}
              />
            </section>

            {/* Current Events Grid */}
            <section className="space-y-6">
               <div className="flex items-center gap-3">
                  <div className="h-8 w-1.5 bg-amber-500 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tighter text-foreground">Your Lineup</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {events.slice(1, 3).map((event, i) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      delay={i * 0.1}
                      isAdmin={isAdmin}
                      onViewDetails={handleViewDetails}
                      onRegister={handleRegister}
                    />
                  ))}
                </div>
            </section>

            {/* Completed Journey */}
            <section className="space-y-6">
               <div className="flex items-center gap-3">
                  <div className="h-8 w-1.5 bg-muted rounded-full" />
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tighter text-muted-foreground">Past Triumphs</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-4">
                  {events.filter(e => e.status === "completed").map((event, i) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      variant="compact"
                      delay={i * 0.05}
                      isAdmin={isAdmin}
                      onViewDetails={handleViewDetails}
                      onRegister={handleRegister}
                    />
                  ))}
                </div>
            </section>
          </div>

          {/* Sidebar Column */}
          <div className="xl:col-span-4 space-y-12 lg:space-y-16">
            
            {/* Ticket / Quick Access */}
            <section className="space-y-6">
               <div className="flex items-center gap-3">
                  <div className="h-8 w-1.5 bg-emerald-500 rounded-full" />
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tighter text-foreground">{isAdmin ? "Admin Actions" : "Active Pass"}</h2>
                </div>
                {!isAdmin ? (
                  <QRTicket ticket={mockTicket} className="max-w-md mx-auto" />
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                     {[
                        { label: "Scanner", href: "/dashboard/scanner", icon: QrCode },
                        { label: "Roster", href: "/dashboard/participants", icon: Users },
                        { label: "Reports", href: "/dashboard/analytics", icon: BarChart3 },
                        { label: "Broad", href: "/dashboard/announcements", icon: Bell },
                     ].map((item) => (
                        <Link href={item.href} key={item.label} className="group">
                           <div className="glass-card p-4 sm:p-6 flex flex-col items-center gap-3 border-border group-hover:border-primary/50 transition-all duration-300 h-full">
                              <item.icon className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                              <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground group-hover:text-foreground text-center">{item.label}</span>
                           </div>
                        </Link>
                     ))}
                  </div>
                )}
            </section>

            {/* Standings */}
            <section className="space-y-6">
               <div className="flex items-center gap-3">
                  <div className="h-8 w-1.5 bg-primary rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tighter text-foreground">Live Ranks</h2>
                </div>
                <Leaderboard
                  entries={mockLeaderboard}
                  highlightTeam="Code Mavericks"
                />
            </section>
          </div>
        </div>
      </div>

      <EventDetailsDialog
        event={selectedEvent}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        isAdmin={isAdmin}
        onRegister={handleRegister}
      />
    </div>
  )
}
