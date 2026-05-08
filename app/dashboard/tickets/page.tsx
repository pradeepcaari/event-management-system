"use client"

import { FadeIn } from "@/components/animated-card"
import { QRTicket, type TicketData } from "@/components/qr-ticket"

const mockTickets: TicketData[] = [
  {
    id: "TKT-2026-001234",
    eventName: "Tech Hackathon 2026",
    eventDate: "May 15, 2026",
    eventTime: "9:00 AM",
    eventVenue: "Tech Hub, Building A",
    participantName: "Alex Johnson",
    participantEmail: "alex.johnson@university.edu",
    ticketType: "vip",
    teamName: "Code Crusaders",
  },
  {
    id: "TKT-2026-005678",
    eventName: "Cultural Night",
    eventDate: "May 16, 2026",
    eventTime: "6:00 PM",
    eventVenue: "Main Auditorium",
    participantName: "Alex Johnson",
    participantEmail: "alex.johnson@university.edu",
    ticketType: "general",
  },
]

export default function TicketsPage() {
  return (
    <div className="p-6 sm:p-8">
      <FadeIn>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">My Tickets</h1>
          <p className="text-muted-foreground">Your digital passes for the fest events</p>
        </div>
      </FadeIn>

      <div className="grid gap-8 lg:grid-cols-2">
        {mockTickets.map((ticket) => (
          <QRTicket key={ticket.id} ticket={ticket} />
        ))}
      </div>
    </div>
  )
}
