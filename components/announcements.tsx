"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Bell, Megaphone, AlertTriangle, Info, CheckCircle, Clock, X } from "lucide-react"
import { useState } from "react"
import { AnimatedCard, StaggerContainer } from "@/components/animated-card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface Announcement {
  id: string
  title: string
  message: string
  type: "info" | "warning" | "success" | "urgent"
  timestamp: Date
  isRead: boolean
  author?: string
}

interface AnnouncementsProps {
  announcements: Announcement[]
  onMarkAsRead?: (id: string) => void
  onDismiss?: (id: string) => void
  variant?: "full" | "compact" | "banner"
}

const typeConfig = {
  info: {
    icon: Info,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
  },
  success: {
    icon: CheckCircle,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/30",
  },
  urgent: {
    icon: Megaphone,
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
  },
}

function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000)
  if (seconds < 60) return "Just now"
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

export function Announcements({
  announcements,
  onMarkAsRead,
  onDismiss,
  variant = "full",
}: AnnouncementsProps) {
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set())

  const handleDismiss = (id: string) => {
    setDismissedIds((prev) => new Set([...prev, id]))
    onDismiss?.(id)
  }

  const visibleAnnouncements = announcements.filter((a) => !dismissedIds.has(a.id))

  if (variant === "banner") {
    const urgentAnnouncement = visibleAnnouncements.find((a) => a.type === "urgent")
    if (!urgentAnnouncement) return null

    return (
      <AnimatePresence>
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="overflow-hidden"
        >
          <div className="flex items-center justify-between gap-4 bg-gradient-to-r from-red-500/20 to-orange-500/20 px-4 py-3 border-b border-red-500/30">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <Megaphone className="h-5 w-5 text-red-400" />
              </motion.div>
              <div>
                <p className="font-semibold text-foreground">{urgentAnnouncement.title}</p>
                <p className="text-sm text-muted-foreground">{urgentAnnouncement.message}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0"
              onClick={() => handleDismiss(urgentAnnouncement.id)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    )
  }

  if (variant === "compact") {
    return (
      <AnimatedCard className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Bell className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-foreground">Recent Updates</h3>
          {visibleAnnouncements.filter((a) => !a.isRead).length > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
              {visibleAnnouncements.filter((a) => !a.isRead).length}
            </span>
          )}
        </div>
        <div className="space-y-2">
          {visibleAnnouncements.slice(0, 3).map((announcement) => {
            const config = typeConfig[announcement.type]
            const Icon = config.icon
            return (
              <motion.div
                key={announcement.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={cn(
                  "flex items-start gap-2 rounded-lg p-2 text-sm",
                  config.bg,
                  !announcement.isRead && "ring-1 ring-primary/30"
                )}
                onClick={() => onMarkAsRead?.(announcement.id)}
              >
                <Icon className={cn("h-4 w-4 mt-0.5 shrink-0", config.color)} />
                <div className="min-w-0 flex-1">
                  <p className="font-medium truncate text-foreground">{announcement.title}</p>
                  <p className="text-xs text-muted-foreground">{formatTimeAgo(announcement.timestamp)}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </AnimatedCard>
    )
  }

  // Full variant
  return (
    <AnimatedCard className="p-0 overflow-hidden">
      <div className="flex items-center justify-between border-b border-border/50 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
            <Bell className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">Announcements</h2>
            <p className="text-xs text-muted-foreground">
              {visibleAnnouncements.filter((a) => !a.isRead).length} unread
            </p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="text-primary">
          Mark all read
        </Button>
      </div>

      <StaggerContainer className="divide-y divide-border/30" staggerDelay={0.05}>
        <AnimatePresence>
          {visibleAnnouncements.map((announcement) => {
            const config = typeConfig[announcement.type]
            const Icon = config.icon

            return (
              <motion.div
                key={announcement.id}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 },
                }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                className={cn(
                  "flex gap-4 p-4 transition-colors hover:bg-muted/30",
                  !announcement.isRead && "bg-primary/5"
                )}
                onClick={() => onMarkAsRead?.(announcement.id)}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                    config.bg
                  )}
                >
                  <Icon className={cn("h-5 w-5", config.color)} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-foreground">{announcement.title}</h3>
                      {announcement.author && (
                        <p className="text-xs text-muted-foreground">by {announcement.author}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {formatTimeAgo(announcement.timestamp)}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDismiss(announcement.id)
                        }}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{announcement.message}</p>
                  {!announcement.isRead && (
                    <span className="mt-2 inline-block h-2 w-2 rounded-full bg-primary" />
                  )}
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </StaggerContainer>
    </AnimatedCard>
  )
}
