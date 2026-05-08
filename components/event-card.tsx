"use client"

import { motion } from "framer-motion"
import { Calendar, MapPin, Users, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AnimatedCard } from "@/components/animated-card"
import { cn } from "@/lib/utils"

export interface EventData {
  id: string
  title: string
  description: string
  category: "technical" | "cultural" | "sports" | "workshop" | "gaming"
  date: string
  time: string
  venue: string
  maxParticipants: number
  currentParticipants: number
  teamSize: { min: number; max: number }
  registrationDeadline: string
  prizePool?: string
  image?: string
  isRegistered?: boolean
  status: "upcoming" | "ongoing" | "completed" | "registration_closed"
}

interface EventCardProps {
  event: EventData
  onRegister?: (eventId: string) => void
  onViewDetails?: (eventId: string) => void
  variant?: "default" | "compact" | "featured"
  delay?: number
}

const categoryColors = {
  technical: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  cultural: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  sports: "bg-green-500/20 text-green-400 border-green-500/30",
  workshop: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  gaming: "bg-purple-500/20 text-purple-400 border-purple-500/30",
}

const statusConfig = {
  upcoming: { label: "Upcoming", color: "bg-primary/20 text-primary" },
  ongoing: { label: "Live Now", color: "bg-green-500/20 text-green-400" },
  completed: { label: "Completed", color: "bg-muted text-muted-foreground" },
  registration_closed: { label: "Closed", color: "bg-destructive/20 text-destructive" },
}

export function EventCard({
  event,
  onRegister,
  onViewDetails,
  variant = "default",
  delay = 0,
}: EventCardProps) {
  const spotsLeft = event.maxParticipants - event.currentParticipants
  const spotsPercentage = (event.currentParticipants / event.maxParticipants) * 100

  if (variant === "compact") {
    return (
      <AnimatedCard
        variant="interactive"
        delay={delay}
        className="p-4"
        onClick={() => onViewDetails?.(event.id)}
      >
        <div className="flex items-center gap-4">
          <div
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold",
              categoryColors[event.category]
            )}
          >
            {event.title.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="truncate font-semibold text-foreground">{event.title}</h3>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {event.date}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {event.venue}
              </span>
            </div>
          </div>
          <Badge variant="outline" className={cn("shrink-0", statusConfig[event.status].color)}>
            {statusConfig[event.status].label}
          </Badge>
        </div>
      </AnimatedCard>
    )
  }

  if (variant === "featured") {
    return (
      <AnimatedCard
        variant="glow"
        delay={delay}
        className="relative overflow-hidden p-0"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
        
        {/* Content */}
        <div className="relative p-6">
          <div className="flex items-start justify-between">
            <div>
              <Badge
                variant="outline"
                className={cn("mb-3", categoryColors[event.category])}
              >
                {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
              </Badge>
              <h2 className="text-2xl font-bold text-foreground">{event.title}</h2>
              <p className="mt-2 line-clamp-2 text-muted-foreground">{event.description}</p>
            </div>
            <Badge className={statusConfig[event.status].color}>
              {statusConfig[event.status].label}
            </Badge>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="glass rounded-lg p-3 text-center">
              <Calendar className="mx-auto h-5 w-5 text-primary" />
              <p className="mt-1 text-sm font-medium">{event.date}</p>
              <p className="text-xs text-muted-foreground">Date</p>
            </div>
            <div className="glass rounded-lg p-3 text-center">
              <Clock className="mx-auto h-5 w-5 text-primary" />
              <p className="mt-1 text-sm font-medium">{event.time}</p>
              <p className="text-xs text-muted-foreground">Time</p>
            </div>
            <div className="glass rounded-lg p-3 text-center">
              <MapPin className="mx-auto h-5 w-5 text-primary" />
              <p className="mt-1 text-sm font-medium truncate">{event.venue}</p>
              <p className="text-xs text-muted-foreground">Venue</p>
            </div>
            <div className="glass rounded-lg p-3 text-center">
              <Users className="mx-auto h-5 w-5 text-primary" />
              <p className="mt-1 text-sm font-medium">{event.teamSize.min}-{event.teamSize.max}</p>
              <p className="text-xs text-muted-foreground">Team Size</p>
            </div>
          </div>

          {event.prizePool && (
            <div className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-primary/10 py-2">
              <span className="text-sm text-muted-foreground">Prize Pool:</span>
              <span className="text-lg font-bold text-primary">{event.prizePool}</span>
            </div>
          )}

          <div className="mt-6 flex gap-3">
            <Button
              className="flex-1"
              onClick={() => onRegister?.(event.id)}
              disabled={event.status !== "upcoming" || event.isRegistered}
            >
              {event.isRegistered ? "Registered" : "Register Now"}
            </Button>
            <Button
              variant="outline"
              className="glass"
              onClick={() => onViewDetails?.(event.id)}
            >
              Details
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </AnimatedCard>
    )
  }

  // Default variant
  return (
    <AnimatedCard variant="interactive" delay={delay} className="group relative overflow-hidden">
      {/* Category indicator */}
      <div
        className={cn(
          "absolute left-0 top-0 h-full w-1 rounded-l-xl transition-all group-hover:w-2",
          event.category === "technical" && "bg-blue-500",
          event.category === "cultural" && "bg-pink-500",
          event.category === "sports" && "bg-green-500",
          event.category === "workshop" && "bg-amber-500",
          event.category === "gaming" && "bg-purple-500"
        )}
      />

      <div className="pl-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <Badge
              variant="outline"
              className={cn("mb-2", categoryColors[event.category])}
            >
              {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
            </Badge>
            <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
              {event.title}
            </h3>
          </div>
          <Badge className={statusConfig[event.status].color}>
            {statusConfig[event.status].label}
          </Badge>
        </div>

        {/* Description */}
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{event.description}</p>

        {/* Event details */}
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{event.venue}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>Team: {event.teamSize.min}-{event.teamSize.max}</span>
          </div>
        </div>

        {/* Registration progress */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Registration</span>
            <span className="font-medium">
              {spotsLeft > 0 ? (
                <span className="text-primary">{spotsLeft} spots left</span>
              ) : (
                <span className="text-destructive">Full</span>
              )}
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
              initial={{ width: 0 }}
              animate={{ width: `${spotsPercentage}%` }}
              transition={{ duration: 1, delay: delay + 0.3 }}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex gap-2">
          <Button
            size="sm"
            className="flex-1"
            onClick={() => onRegister?.(event.id)}
            disabled={event.status !== "upcoming" || event.isRegistered || spotsLeft === 0}
          >
            {event.isRegistered ? "Registered" : spotsLeft === 0 ? "Full" : "Register"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="glass"
            onClick={() => onViewDetails?.(event.id)}
          >
            View Details
          </Button>
        </div>
      </div>
    </AnimatedCard>
  )
}
