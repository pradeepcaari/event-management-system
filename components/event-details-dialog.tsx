"use client"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, Users, Trophy, ShieldCheck } from "lucide-react"
import type { EventData } from "./event-card"
import { Button } from "./ui/button"

interface EventDetailsDialogProps {
  event: EventData | null
  open: boolean
  onOpenChange: (open: boolean) => void
  isAdmin?: boolean
  onRegister?: (id: string) => void
}

export function EventDetailsDialog({ event, open, onOpenChange, isAdmin, onRegister }: EventDetailsDialogProps) {
  if (!event) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-background/95 backdrop-blur-xl border-border/50">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary" className="capitalize">
              {event.category}
            </Badge>
            {event.isRegistered && (
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                <ShieldCheck className="mr-1 h-3 w-3" />
                Registered
              </Badge>
            )}
          </div>
          <DialogTitle className="text-2xl font-bold">{event.title}</DialogTitle>
          <DialogDescription className="text-muted-foreground pt-2">
            {event.description}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="flex flex-col items-center p-3 rounded-xl bg-muted/50 border border-border/50">
              <Calendar className="h-5 w-5 text-primary mb-2" />
              <span className="text-sm font-semibold">{event.date}</span>
              <span className="text-[10px] uppercase text-muted-foreground">Date</span>
            </div>
            <div className="flex flex-col items-center p-3 rounded-xl bg-muted/50 border border-border/50">
              <Clock className="h-5 w-5 text-primary mb-2" />
              <span className="text-sm font-semibold">{event.time}</span>
              <span className="text-[10px] uppercase text-muted-foreground">Time</span>
            </div>
            <div className="flex flex-col items-center p-3 rounded-xl bg-muted/50 border border-border/50">
              <MapPin className="h-5 w-5 text-primary mb-2" />
              <span className="text-sm font-semibold truncate w-full text-center">{event.venue}</span>
              <span className="text-[10px] uppercase text-muted-foreground">Venue</span>
            </div>
            <div className="flex flex-col items-center p-3 rounded-xl bg-muted/50 border border-border/50">
              <Users className="h-5 w-5 text-primary mb-2" />
              <span className="text-sm font-semibold">{event.teamSize.min}-{event.teamSize.max}</span>
              <span className="text-[10px] uppercase text-muted-foreground">Team Size</span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Event Rules & Info</h4>
            <ul className="grid gap-2 text-sm">
              <li className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                Registration deadline: {event.registrationDeadline}
              </li>
              <li className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                Current participants: {event.currentParticipants} / {event.maxParticipants}
              </li>
              {event.prizePool && (
                <li className="flex items-center gap-2 font-bold text-primary">
                  <Trophy className="h-4 w-4" />
                  Grand Prize: {event.prizePool}
                </li>
              )}
            </ul>
          </div>

          <div className="flex gap-3 pt-4 border-t border-border/50">
            {!isAdmin && (
              <Button 
                className="flex-1 glow-primary" 
                disabled={event.status !== "upcoming" || event.isRegistered}
                onClick={() => onRegister && onRegister(event.id)}
              >
                {event.isRegistered ? "Already Registered" : "Register Now"}
              </Button>
            )}
            <Button variant="outline" className="flex-1" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
