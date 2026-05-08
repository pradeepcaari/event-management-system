"use client"

import { motion } from "framer-motion"
import { Trophy, Medal, Crown, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { AnimatedCard, StaggerContainer } from "@/components/animated-card"
import { cn } from "@/lib/utils"

interface LeaderboardEntry {
  rank: number
  previousRank: number
  teamName: string
  collegeName: string
  points: number
  eventsWon: number
  avatar?: string
}

interface LeaderboardProps {
  entries: LeaderboardEntry[]
  title?: string
  highlightTeam?: string
}

export function Leaderboard({ entries, title = "Live Leaderboard", highlightTeam }: LeaderboardProps) {
  const getRankChange = (current: number, previous: number) => {
    if (current < previous) return { icon: TrendingUp, color: "text-green-500", label: `+${previous - current}` }
    if (current > previous) return { icon: TrendingDown, color: "text-red-500", label: `-${current - previous}` }
    return { icon: Minus, color: "text-muted-foreground", label: "-" }
  }

  const getRankBadge = (rank: number) => {
    if (rank === 1) return { icon: Crown, color: "text-amber-400", bg: "bg-amber-500/20" }
    if (rank === 2) return { icon: Medal, color: "text-slate-300", bg: "bg-slate-400/20" }
    if (rank === 3) return { icon: Medal, color: "text-amber-600", bg: "bg-amber-600/20" }
    return { icon: Trophy, color: "text-muted-foreground", bg: "bg-muted" }
  }

  const topThree = entries.slice(0, 3)
  const restEntries = entries.slice(3)

  return (
    <AnimatedCard className="p-0 overflow-hidden">
      {/* Header */}
      <div className="border-b border-border/50 bg-gradient-to-r from-primary/10 to-accent/10 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <Trophy className="h-5 w-5 text-primary" />
            </motion.div>
            <div>
              <h2 className="text-lg font-bold text-foreground">{title}</h2>
              <p className="text-xs text-muted-foreground">Real-time rankings</p>
            </div>
          </div>
          <motion.div
            className="flex items-center gap-1.5 rounded-full bg-green-500/20 px-3 py-1"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-xs font-medium text-green-500">Live</span>
          </motion.div>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="flex items-end justify-center gap-4 px-6 py-8">
        {/* 2nd Place */}
        {topThree[1] && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center"
          >
            <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-slate-300/30 to-slate-500/30 text-xl font-bold text-slate-300 ring-2 ring-slate-400/50">
              {topThree[1].teamName.charAt(0)}
            </div>
            <p className="text-center text-sm font-semibold truncate max-w-[80px]">{topThree[1].teamName}</p>
            <p className="text-xs text-muted-foreground">{topThree[1].points} pts</p>
            <div className="mt-2 flex h-20 w-20 items-center justify-center rounded-t-lg bg-gradient-to-b from-slate-400/30 to-slate-500/20">
              <span className="text-2xl font-bold text-slate-300">2</span>
            </div>
          </motion.div>
        )}

        {/* 1st Place */}
        {topThree[0] && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Crown className="mb-1 h-6 w-6 text-amber-400" />
            </motion.div>
            <div className="mb-2 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-300/30 to-amber-600/30 text-2xl font-bold text-amber-400 ring-2 ring-amber-400/50 glow-primary">
              {topThree[0].teamName.charAt(0)}
            </div>
            <p className="text-center text-sm font-semibold truncate max-w-[100px]">{topThree[0].teamName}</p>
            <p className="text-xs text-muted-foreground">{topThree[0].points} pts</p>
            <div className="mt-2 flex h-28 w-24 items-center justify-center rounded-t-lg bg-gradient-to-b from-amber-400/30 to-amber-600/20">
              <span className="text-3xl font-bold text-amber-400">1</span>
            </div>
          </motion.div>
        )}

        {/* 3rd Place */}
        {topThree[2] && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center"
          >
            <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-600/30 to-amber-800/30 text-xl font-bold text-amber-600 ring-2 ring-amber-600/50">
              {topThree[2].teamName.charAt(0)}
            </div>
            <p className="text-center text-sm font-semibold truncate max-w-[80px]">{topThree[2].teamName}</p>
            <p className="text-xs text-muted-foreground">{topThree[2].points} pts</p>
            <div className="mt-2 flex h-16 w-20 items-center justify-center rounded-t-lg bg-gradient-to-b from-amber-600/30 to-amber-800/20">
              <span className="text-2xl font-bold text-amber-600">3</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Rest of leaderboard */}
      <StaggerContainer className="border-t border-border/50" staggerDelay={0.05}>
        {restEntries.map((entry) => {
          const rankChange = getRankChange(entry.rank, entry.previousRank)
          const RankChangeIcon = rankChange.icon
          const isHighlighted = entry.teamName === highlightTeam

          return (
            <motion.div
              key={entry.rank}
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 },
              }}
              className={cn(
                "flex items-center gap-4 border-b border-border/30 px-6 py-3 transition-colors hover:bg-muted/30",
                isHighlighted && "bg-primary/5"
              )}
            >
              {/* Rank */}
              <div className="flex w-12 items-center justify-center">
                <span className="text-lg font-bold text-muted-foreground">#{entry.rank}</span>
              </div>

              {/* Rank change indicator */}
              <div className="flex w-8 items-center justify-center">
                <RankChangeIcon className={cn("h-4 w-4", rankChange.color)} />
              </div>

              {/* Team info */}
              <div className="flex flex-1 items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20 font-bold text-foreground">
                  {entry.teamName.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-foreground">{entry.teamName}</p>
                  <p className="truncate text-xs text-muted-foreground">{entry.collegeName}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="hidden items-center gap-4 text-sm sm:flex">
                <div className="text-center">
                  <p className="font-semibold text-foreground">{entry.eventsWon}</p>
                  <p className="text-xs text-muted-foreground">Won</p>
                </div>
              </div>

              {/* Points */}
              <div className="text-right">
                <p className="text-lg font-bold text-primary">{entry.points}</p>
                <p className="text-xs text-muted-foreground">points</p>
              </div>
            </motion.div>
          )
        })}
      </StaggerContainer>
    </AnimatedCard>
  )
}
