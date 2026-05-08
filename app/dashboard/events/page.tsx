"use client"

import { useEffect, useState } from "react"
import { FadeIn, StaggerContainer } from "@/components/animated-card"
import { EventCard, type EventData } from "@/components/event-card"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Plus, Search, Filter } from "lucide-react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { EventDetailsDialog } from "@/components/event-details-dialog"

const allEvents: EventData[] = [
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
    isRegistered: true,
    status: "upcoming",
  },
  {
    id: "evt-003",
    title: "AI Workshop",
    description: "Hands-on session on building applications with Large Language Models",
    category: "technical",
    date: "May 10, 2026",
    time: "2:00 PM",
    venue: "Lab 4",
    maxParticipants: 50,
    currentParticipants: 50,
    teamSize: { min: 1, max: 1 },
    registrationDeadline: "May 9, 2026",
    isRegistered: true,
    status: "completed",
  },
  {
    id: "evt-004",
    title: "Sports Tournament",
    description: "Inter-college football and basketball championship",
    category: "sports",
    date: "May 17, 2026",
    time: "8:00 AM",
    venue: "Sports Complex",
    maxParticipants: 100,
    currentParticipants: 88,
    teamSize: { min: 5, max: 12 },
    registrationDeadline: "May 16, 2026",
    isRegistered: false,
    status: "upcoming",
  },
]

export default function EventsPage() {
  const [role, setRole] = useState<string>("participant")
  const [events, setEvents] = useState<EventData[]>(allEvents)
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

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

  useEffect(() => {
    const userData = sessionStorage.getItem("user")
    if (userData) {
      const user = JSON.parse(userData)
      setRole(user.role || "participant")
    }
  }, [])

  const isAdmin = role === "admin"

  const filteredEvents = events.filter(event => 
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-background text-foreground p-6 lg:p-10">
      <FadeIn>
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-black tracking-tighter text-foreground">
              {isAdmin ? "Event Management" : "Discovery Portal"}
            </h1>
            <p className="text-muted-foreground text-sm font-medium">
              {isAdmin ? "Full control over the fest itinerary and logistics." : "Find your next challenge and secure your spot."}
            </p>
          </div>
          {isAdmin && (
            <Button className="glow-primary h-11 px-6 font-bold uppercase tracking-widest text-xs" asChild>
              <Link href="/dashboard/events/create">
                <Plus className="mr-2 h-4 w-4" />
                Create New Event
              </Link>
            </Button>
          )}
        </div>
      </FadeIn>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search by name, category, or keyword..." 
            className="h-12 glass-card pl-10 focus:border-primary/50 text-foreground" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" className="glass h-12 px-6 border-border text-foreground hover:bg-foreground/10">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </Button>
      </div>

      <StaggerContainer className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3" staggerDelay={0.05}>
        {filteredEvents.map((event, index) => (
          <motion.div
            key={event.id}
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <EventCard
              event={event}
              isAdmin={isAdmin}
              onRegister={handleRegister}
              onViewDetails={handleViewDetails}
            />
          </motion.div>
        ))}
      </StaggerContainer>

      {filteredEvents.length === 0 && (
        <div className="mt-20 text-center space-y-4">
           <div className="inline-flex h-20 w-20 items-center justify-center rounded-full glass-card">
              <Search className="h-8 w-8 text-muted-foreground" />
           </div>
           <div>
             <h3 className="text-xl font-bold text-foreground">No results found</h3>
             <p className="text-muted-foreground">Try adjusting your search or filters.</p>
           </div>
        </div>
      )}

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
