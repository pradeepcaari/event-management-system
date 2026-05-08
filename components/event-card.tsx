"use client"

import { motion } from "framer-motion"
import { Calendar, MapPin, Users, Clock, ArrowRight, Trophy, Star, CheckCircle2 } from "lucide-react"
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
  isAdmin?: boolean
}

const categoryColors = {
  technical: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  cultural: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  sports: "bg-green-500/10 text-green-400 border-green-500/20",
  workshop: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  gaming: "bg-purple-500/10 text-purple-400 border-purple-500/20",
}

const statusConfig = {
  upcoming: { label: "Upcoming", color: "bg-primary/10 text-primary border-primary/20" },
  ongoing: { label: "Live Now", color: "bg-green-500/10 text-green-400 border-green-500/20" },
  completed: { label: "Completed", color: "bg-muted text-muted-foreground border-transparent" },
  registration_closed: { label: "Closed", color: "bg-destructive/10 text-destructive border-destructive/20" },
}

export function EventCard({
  event,
  onRegister,
  onViewDetails,
  variant = "default",
  delay = 0,
  isAdmin = false,
}: EventCardProps) {
  const spotsLeft = event.maxParticipants - event.currentParticipants
  const spotsPercentage = (event.currentParticipants / event.maxParticipants) * 100

  // COMPACT VARIANT (for History)
  if (variant === "compact") {
    return (
      <AnimatedCard
        variant="interactive"
        delay={delay}
        className="group p-3 border-border/40 hover:border-primary/30 transition-all duration-300"
        onClick={() => onViewDetails?.(event.id)}
      >
        <div className="flex items-center gap-4">
          <div className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border",
            categoryColors[event.category]
          )}>
            {event.category === 'technical' ? <Star className="h-5 w-5" /> : <Trophy className="h-5 w-5" />}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="truncate text-sm font-bold text-foreground group-hover:text-primary transition-colors">
              {event.title}
            </h3>
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{event.date}</p>
          </div>
          <div className="flex items-center gap-2">
             <Badge variant="outline" className="text-[10px] h-5 border-green-500/30 text-green-500 bg-green-500/5">
                Completed
             </Badge>
             <ArrowRight className="h-3 w-3 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </AnimatedCard>
    )
  }

  // FEATURED VARIANT (Main Dashboard Banner)
  if (variant === "featured") {
    return (
      <AnimatedCard
        variant="glow"
        delay={delay}
        className="relative overflow-hidden p-0 border-none group glass-card"
      >
        {/* Background Patterns */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-background/80 to-accent/30 opacity-60 dark:opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(116,0,184,0.15),rgba(255,255,255,0))]" />
        
        <div className="relative p-5 sm:p-8 flex flex-col md:flex-row lg:items-stretch gap-6 sm:gap-8 items-center">
          <div className="flex-1 space-y-4 text-center md:text-left">
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              <Badge variant="outline" className={cn("px-2 sm:px-3 py-1 text-[10px] sm:text-xs font-bold tracking-widest uppercase", categoryColors[event.category])}>
                {event.category}
              </Badge>
              {event.isRegistered && (
                <Badge variant="secondary" className="bg-green-500/20 text-green-600 dark:text-green-400 border-green-500/30 px-2 sm:px-3 py-1 text-[10px] sm:text-xs">
                  <CheckCircle2 className="mr-1 h-3 w-3" /> Registered
                </Badge>
              )}
            </div>
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tighter text-foreground leading-tight">
              {event.title}
            </h2>
            <p className="text-muted-foreground text-xs sm:text-sm lg:text-base max-w-lg leading-relaxed line-clamp-3 md:line-clamp-none">
              {event.description}
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 sm:gap-6 pt-2">
              <div className="flex flex-col items-center md:items-start">
                <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Date & Time</span>
                <span className="text-xs sm:text-sm font-semibold text-foreground">{event.date} • {event.time}</span>
              </div>
              <div className="flex flex-col items-center md:items-start">
                <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Venue</span>
                <span className="text-xs sm:text-sm font-semibold text-foreground">{event.venue}</span>
              </div>
              <div className="flex flex-col items-center md:items-start">
                <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Prize Pool</span>
                <span className="text-xs sm:text-sm font-bold text-primary">{event.prizePool || "Bragging Rights"}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 justify-center md:justify-start">
              <Button size="lg" className="glow-primary h-10 sm:h-12 px-6 sm:px-8 font-bold text-xs sm:text-sm" onClick={() => onViewDetails?.(event.id)}>
                View Details
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              {isAdmin && (
                <Button size="lg" variant="outline" className="glass h-10 sm:h-12 px-6 sm:px-8 font-bold text-foreground text-xs sm:text-sm">
                  Manage Event
                </Button>
              )}
            </div>
          </div>

          <div className="hidden lg:block w-px h-auto bg-gradient-to-b from-transparent via-slate-700 to-transparent my-4" />

          <div className="flex flex-col items-center justify-center gap-2 p-5 sm:p-6 glass-card rounded-2xl border-white/5 w-full md:w-auto min-w-[180px] lg:min-w-[220px]">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Registration</span>
            <div className="text-2xl sm:text-3xl font-black text-foreground">{event.currentParticipants}<span className="text-muted-foreground">/{event.maxParticipants}</span></div>
            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${spotsPercentage}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </div>
            <span className="text-[10px] text-primary font-bold uppercase tracking-wider">{spotsLeft} SPOTS LEFT</span>
          </div>
        </div>
      </AnimatedCard>
    )
  }

  // DEFAULT VARIANT (Secondary Events)
  return (
    <AnimatedCard variant="interactive" delay={delay} className="group relative overflow-hidden p-0 border-border/40 hover:border-primary/40">
      {/* Visual Accent */}
      <div className={cn(
        "h-1.5 w-full",
        event.category === "technical" ? "bg-blue-500" :
        event.category === "cultural" ? "bg-pink-500" :
        event.category === "sports" ? "bg-green-500" : "bg-primary"
      )} />

      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className={cn("text-[9px] h-4 uppercase font-bold", categoryColors[event.category])}>
                {event.category}
              </Badge>
              {event.isRegistered && (
                <span className="flex items-center text-[10px] text-green-500 font-bold">
                   <CheckCircle2 className="mr-1 h-3 w-3" /> REGISTERED
                </span>
              )}
            </div>
            <h3 className="text-lg font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
              {event.title}
            </h3>
          </div>
          <Badge className={cn("text-[10px] h-5", statusConfig[event.status].color)}>
            {statusConfig[event.status].label}
          </Badge>
        </div>

        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {event.description}
        </p>

        <div className="grid grid-cols-2 gap-y-3 gap-x-4 pt-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 text-primary/70" />
            <span className="font-medium text-foreground/80">{event.date}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 text-primary/70" />
            <span className="font-medium text-foreground/80 truncate">{event.venue}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-primary/70" />
            <span className="font-medium text-foreground/80">{event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5 text-primary/70" />
            <span className="font-medium text-foreground/80">Team: {event.teamSize.max} max</span>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between gap-4">
           {!isAdmin && !event.isRegistered ? (
              <Button size="sm" className="flex-1 font-bold h-9" onClick={() => onRegister?.(event.id)}>
                Register
              </Button>
           ) : (
              <Button size="sm" variant="outline" className="flex-1 font-bold h-9 glass" onClick={() => onViewDetails?.(event.id)}>
                {event.isRegistered ? "Event Info" : "Manage"}
              </Button>
           )}
           <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full hover:bg-primary/10 hover:text-primary" onClick={() => onViewDetails?.(event.id)}>
             <ArrowRight className="h-4 w-4" />
           </Button>
        </div>
      </div>
    </AnimatedCard>
  )
}
