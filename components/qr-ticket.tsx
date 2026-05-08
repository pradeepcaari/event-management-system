"use client"

import { QRCodeSVG } from "qrcode.react"
import { motion } from "framer-motion"
import { Download, Share2, Calendar, MapPin, Clock, ShieldCheck } from "lucide-react"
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
    general: "glass-card",
    vip: "glass-card border-amber-500/30 from-amber-500/10 to-transparent",
    premium: "glass-card border-emerald-500/30 from-emerald-500/10 to-transparent",
  }

  const qrData = JSON.stringify({
    ticketId: ticket.id,
    eventName: ticket.eventName,
    participant: ticket.participantName,
    type: ticket.ticketType,
  })

  return (
    <AnimatedCard
      variant="glow"
      className={cn(
        "relative overflow-hidden bg-gradient-to-br p-0 border-none shadow-2xl",
        ticketTypeStyles[ticket.ticketType],
        className
      )}
    >
      {/* Decorative Ticket Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(120,119,198,0.1),transparent)]" />
      
      <div className="relative flex flex-col">
        {/* Main Part */}
        <div className="p-6 space-y-6">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span className="text-[10px] font-black tracking-[0.2em] text-primary uppercase">Official Entry Pass</span>
              </div>
              <h3 className="text-xl font-black text-foreground leading-tight uppercase tracking-tighter">
                {ticket.eventName}
              </h3>
            </div>
            <div className="text-right">
              <span className="text-[9px] font-bold text-muted-foreground uppercase">Serial No.</span>
              <p className="text-[11px] font-mono font-bold text-foreground uppercase tracking-wider">{ticket.id.slice(0, 8)}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Date</span>
              <div className="flex items-center gap-2 text-foreground">
                <Calendar className="h-3 w-3 text-primary" />
                <span className="text-xs font-bold">{ticket.eventDate}</span>
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Time</span>
              <div className="flex items-center gap-2 text-foreground">
                <Clock className="h-3 w-3 text-primary" />
                <span className="text-xs font-bold">{ticket.eventTime}</span>
              </div>
            </div>
          </div>

          <div className="space-y-1">
             <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Location</span>
             <div className="flex items-center gap-2 text-foreground">
               <MapPin className="h-3 w-3 text-primary" />
               <span className="text-xs font-bold truncate">{ticket.eventVenue}</span>
             </div>
          </div>
        </div>

        {/* Perforation Line */}
        <div className="relative h-6 flex items-center">
          <div className="absolute -left-3 w-6 h-6 rounded-full bg-background z-20" />
          <div className="absolute -right-3 w-6 h-6 rounded-full bg-background z-20" />
          <div className="w-full border-t-2 border-dashed border-border mx-4" />
        </div>

        {/* Stub Part */}
        <div className="p-6 bg-foreground/5 backdrop-blur-md flex items-center gap-6">
          <div className="flex-1 space-y-1">
            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Holder</span>
            <p className="text-sm font-black text-foreground uppercase truncate">{ticket.participantName}</p>
            <p className="text-[10px] font-bold text-primary tracking-wider">{ticket.ticketType.toUpperCase()} PASS</p>
          </div>

          <motion.div 
            className="p-1.5 bg-white rounded-lg shadow-inner"
            whileHover={{ scale: 1.05 }}
          >
            <QRCodeSVG
              id={`qr-${ticket.id}`}
              value={qrData}
              size={64}
              level="H"
              includeMargin={false}
              className="h-16 w-16"
            />
          </motion.div>
        </div>

        {/* Actions Button */}
        <div className="px-6 pb-6 pt-2 flex gap-2">
           <Button variant="outline" size="sm" className="flex-1 h-9 glass text-[10px] font-black uppercase tracking-widest text-foreground border-border hover:bg-foreground/10">
              <Download className="mr-2 h-3 w-3" /> Save
           </Button>
           <Button variant="outline" size="sm" className="flex-1 h-9 glass text-[10px] font-black uppercase tracking-widest text-foreground border-border hover:bg-foreground/10">
              <Share2 className="mr-2 h-3 w-3" /> Share
           </Button>
        </div>
      </div>
    </AnimatedCard>
  )
}

export function QRScanResult({ isValid, ticketData, onClose }: { isValid: boolean; ticketData?: TicketData; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={cn(
        "glass-card rounded-2xl p-6 text-center border-2",
        isValid ? "border-emerald-500/30" : "border-destructive/30"
      )}
    >
      <div className={cn(
        "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full",
        isValid ? "bg-emerald-500/20 text-emerald-400" : "bg-destructive/20 text-destructive"
      )}>
        {isValid ? <ShieldCheck className="h-8 w-8" /> : <ShieldCheck className="h-8 w-8 opacity-50" />}
      </div>

      <h3 className={cn("text-xl font-black uppercase tracking-tighter", isValid ? "text-emerald-400" : "text-destructive")}>
        {isValid ? "Access Granted" : "Access Denied"}
      </h3>

      {isValid && ticketData && (
        <div className="mt-6 text-left space-y-4 bg-foreground/5 p-4 rounded-xl border border-border">
          <div>
            <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Participant</p>
            <p className="text-sm font-bold text-foreground uppercase">{ticketData.participantName}</p>
          </div>
          <div>
            <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Event</p>
            <p className="text-sm font-bold text-foreground uppercase">{ticketData.eventName}</p>
          </div>
        </div>
      )}

      <Button className="mt-6 w-full h-11 font-bold uppercase tracking-widest" onClick={onClose} variant={isValid ? "default" : "destructive"}>
        {isValid ? "Done" : "Try Again"}
      </Button>
    </motion.div>
  )
}
