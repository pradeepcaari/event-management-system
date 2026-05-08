"use client"

import { FadeIn } from "@/components/animated-card"
import { Announcements, type Announcement } from "@/components/announcements"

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
]

export default function AnnouncementsPage() {
  return (
    <div className="p-6 sm:p-8">
      <FadeIn>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Announcements</h1>
          <p className="text-muted-foreground">Stay updated with the latest fest news</p>
        </div>
      </FadeIn>

      <div className="max-w-4xl">
        <Announcements announcements={mockAnnouncements} variant="full" />
      </div>
    </div>
  )
}
