"use client"

import { QRCodeSVG } from "qrcode.react"
import { motion } from "framer-motion"
import { Download, Share2, Calendar, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedCard } from "@/components/animated-card"
import { cn } from "@/lib/utils"

export interface TicketData {
  id: string
  eventName: string
  eventDate: string
  eventTime: string
  eventVenue: string
  participantName: string
  participantEmail: string
  ticketType: "general" | "vip" | "premium"
  teamName?: string
}

interface QRTicketProps {
  ticket: TicketData
  className?: string
}

export function QRTicket({ ticket, className }: QRTicketProps) {
  const ticketTypeStyles = {
    general: "from-primary/20 to-accent/20 border-primary/30",
    vip: "from-amber-500/20 to-orange-500/20 border-amber-500/30",
    premium: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30",
  }

  const ticketTypeLabels = {
    general: "General Admission",
    vip: "VIP Access",
    premium: "Premium Pass",
  }

  // Generate QR code data - contains ticket verification info
  const qrData = JSON.stringify({
    ticketId: ticket.id,
    eventName: ticket.eventName,
    participant: ticket.participantName,
    type: ticket.ticketType,
    timestamp: Date.now(),
  })

  const handleDownload = () => {
    const svg = document.getElementById(`qr-${ticket.id}`)
    if (!svg) return

    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    const img = new Image()

    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      ctx?.drawImage(img, 0, 0)
      const pngFile = canvas.toDataURL("image/png")
      const downloadLink = document.createElement("a")
      downloadLink.download = `ticket-${ticket.id}.png`
      downloadLink.href = pngFile
      downloadLink.click()
    }

    img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)))
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: `Ticket for ${ticket.eventName}`,
        text: `My ticket for ${ticket.eventName} on ${ticket.eventDate}`,
        url: window.location.href,
      })
    }
  }

  return (
    <AnimatedCard
      variant="glow"
      className={cn(
        "relative overflow-hidden bg-gradient-to-br",
        ticketTypeStyles[ticket.ticketType],
        className
      )}
    >
      {/* Decorative elements */}
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
      <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-accent/10 blur-2xl" />

      <div className="relative z-10">
        {/* Header */}
        <div className="mb-4 sm:mb-6 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <motion.span
              className="inline-block rounded-full bg-primary/20 px-2 sm:px-3 py-1 text-xs font-medium text-primary"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              {ticketTypeLabels[ticket.ticketType]}
            </motion.span>
            <h3 className="mt-2 text-lg sm:text-xl font-bold text-foreground">{ticket.eventName}</h3>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs text-muted-foreground">Ticket ID</p>
            <p className="font-mono text-xs sm:text-sm text-foreground">{ticket.id.slice(0, 8).toUpperCase()}</p>
          </div>
        </div>

        {/* Event Details */}
        <div className="mb-6 grid gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{ticket.eventDate}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{ticket.eventTime}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{ticket.eventVenue}</span>
          </div>
        </div>

        {/* Divider with notches */}
        <div className="relative my-6">
          <div className="absolute -left-10 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-background" />
          <div className="absolute -right-10 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-background" />
          <div className="border-t-2 border-dashed border-border/50" />
        </div>

        {/* QR Code Section */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <motion.div
            className="rounded-xl bg-white p-2 sm:p-3"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          >
            <QRCodeSVG
              id={`qr-${ticket.id}`}
              value={qrData}
              size={80}
              level="H"
              includeMargin={false}
              bgColor="#FFFFFF"
              fgColor="#000000"
              className="h-20 w-20 sm:h-24 sm:w-24"
            />
          </motion.div>

          <div className="flex-1 text-center sm:text-left">
            <p className="font-semibold text-foreground">{ticket.participantName}</p>
            <p className="text-xs sm:text-sm text-muted-foreground break-all">{ticket.participantEmail}</p>
            {ticket.teamName && (
              <p className="mt-1 text-xs sm:text-sm text-primary">Team: {ticket.teamName}</p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 sm:mt-6 flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 glass text-xs sm:text-sm"
            onClick={handleDownload}
          >
            <Download className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
            Download
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1 glass text-xs sm:text-sm"
            onClick={handleShare}
          >
            <Share2 className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
            Share
          </Button>
        </div>
      </div>
    </AnimatedCard>
  )
}

// QR Scanner result component for admin verification
interface QRScanResultProps {
  isValid: boolean
  ticketData?: TicketData
  onClose: () => void
}

export function QRScanResult({ isValid, ticketData, onClose }: QRScanResultProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={cn(
        "glass-card rounded-2xl p-6 text-center",
        isValid ? "border-emerald-500/50" : "border-destructive/50"
      )}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300 }}
        className={cn(
          "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full",
          isValid ? "bg-emerald-500/20" : "bg-destructive/20"
        )}
      >
        {isValid ? (
          <svg className="h-8 w-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <svg className="h-8 w-8 text-destructive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        )}
      </motion.div>

      <h3 className={cn("text-xl font-bold", isValid ? "text-emerald-500" : "text-destructive")}>
        {isValid ? "Valid Ticket" : "Invalid Ticket"}
      </h3>

      {isValid && ticketData && (
        <div className="mt-4 text-left">
          <p className="text-sm text-muted-foreground">Participant</p>
          <p className="font-semibold">{ticketData.participantName}</p>
          <p className="mt-2 text-sm text-muted-foreground">Event</p>
          <p className="font-semibold">{ticketData.eventName}</p>
          <p className="mt-2 text-sm text-muted-foreground">Ticket Type</p>
          <p className="font-semibold capitalize">{ticketData.ticketType}</p>
        </div>
      )}

      <Button className="mt-6 w-full" onClick={onClose}>
        {isValid ? "Check In Complete" : "Try Again"}
      </Button>
    </motion.div>
  )
}
