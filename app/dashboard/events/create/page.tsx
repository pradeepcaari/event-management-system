"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { FadeIn, AnimatedCard } from "@/components/animated-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar as CalendarIcon, Clock, MapPin, Users, Trophy, ArrowLeft, Check } from "lucide-react"

export default function CreateEventPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setSuccess(true)
      setTimeout(() => {
        router.push("/dashboard/events")
      }, 2000)
    }, 1500)
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8">
        <div className="h-20 w-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6 animate-in zoom-in-95 duration-500">
          <Check className="h-10 w-10 text-green-500" />
        </div>
        <h1 className="text-3xl font-bold mb-2">Event Created Successfully!</h1>
        <p className="text-muted-foreground">Redirecting you to the events list...</p>
      </div>
    )
  }

  return (
    <div className="p-6 sm:p-8 max-w-4xl mx-auto">
      <Button 
        variant="ghost" 
        className="mb-6" 
        onClick={() => router.back()}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Events
      </Button>

      <FadeIn>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Create New Event</h1>
          <p className="text-muted-foreground">Fill in the details to launch a new fest activity</p>
        </div>
      </FadeIn>

      <form onSubmit={handleSubmit} className="space-y-8">
        <AnimatedCard className="p-6 space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <span className="h-6 w-1 bg-primary rounded-full" />
              Basic Information
            </h2>
            
            <div className="grid gap-2">
              <Label htmlFor="title">Event Title</Label>
              <Input id="title" placeholder="e.g. RoboWars 2026" required />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Describe what the event is about..." className="min-h-[100px]" required />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select defaultValue="technical">
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="technical">Technical</SelectItem>
                    <SelectItem value="cultural">Cultural</SelectItem>
                    <SelectItem value="sports">Sports</SelectItem>
                    <SelectItem value="workshop">Workshop</SelectItem>
                    <SelectItem value="gaming">Gaming</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prize">Prize Pool (Optional)</Label>
                <div className="relative">
                  <Trophy className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="prize" placeholder="e.g. $1000" className="pl-10" />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border/50">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <span className="h-6 w-1 bg-primary rounded-full" />
              Date & Venue
            </h2>
            
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="date">Date</Label>
                <div className="relative">
                  <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="date" type="date" className="pl-10" required />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="time">Time</Label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="time" type="time" className="pl-10" required />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="venue">Venue</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="venue" placeholder="e.g. Auditorium" className="pl-10" required />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border/50">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <span className="h-6 w-1 bg-primary rounded-full" />
              Participation Limits
            </h2>
            
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="max">Max Participants</Label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="max" type="number" defaultValue="100" className="pl-10" required />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="minTeam">Min Team Size</Label>
                <Input id="minTeam" type="number" defaultValue="1" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="maxTeam">Max Team Size</Label>
                <Input id="maxTeam" type="number" defaultValue="1" required />
              </div>
            </div>
          </div>
        </AnimatedCard>

        <div className="flex justify-end gap-4">
          <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
          <Button type="submit" className="glow-primary px-8" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Launch Event"}
          </Button>
        </div>
      </form>
    </div>
  )
}
