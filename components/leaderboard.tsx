"use client"

import { motion } from "framer-motion"
import { Trophy, Medal, Crown, TrendingUp, TrendingDown, Minus, Star } from "lucide-react"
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

export function Leaderboard({ entries, title = "Live Standings", highlightTeam }: LeaderboardProps) {
  const getRankChange = (current: number, previous: number) => {
    if (current < previous) return { icon: TrendingUp, color: "text-green-500", label: `+${previous - current}` }
    if (current > previous) return { icon: TrendingDown, color: "text-red-500", label: `-${current - previous}` }
    return { icon: Minus, color: "text-muted-foreground", label: "-" }
  }

  const topThree = entries.slice(0, 3)
  const restEntries = entries.slice(3)

  return (
    <AnimatedCard className="p-0 overflow-hidden border-none shadow-xl glass-card">
      {/* Header */}
      <div className="border-b border-white/5 dark:border-white/10 px-6 py-5 bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 ring-1 ring-primary/40">
              <Trophy className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-base font-bold text-foreground tracking-tight">{title}</h2>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Real-time update</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stylized Podium */}
      <div className="flex items-end justify-center gap-1 sm:gap-2 px-4 sm:px-6 py-6 sm:py-8 border-b border-white/5 dark:border-white/10 bg-foreground/5">
        {/* 2nd Place */}
        {topThree[1] && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-1.5 sm:gap-2"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-slate-400/20 blur-xl rounded-full group-hover:bg-slate-400/40 transition-all" />
              <div className="relative flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-background border-2 border-slate-400/50 text-base sm:text-xl font-black text-slate-300">
                {topThree[1].teamName.charAt(0)}
              </div>
              <div className="absolute -bottom-1 -right-1 flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-slate-400 text-[8px] sm:text-[10px] font-bold text-background">2</div>
            </div>
            <div className="text-center">
              <p className="text-[10px] sm:text-[11px] font-bold text-foreground truncate max-w-[60px] sm:max-w-[70px] uppercase tracking-tighter">{topThree[1].teamName}</p>
              <p className="text-[9px] sm:text-[10px] font-bold text-muted-foreground">{topThree[1].points} PTS</p>
            </div>
          </motion.div>
        )}

        {/* 1st Place */}
        {topThree[0] && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="flex flex-col items-center gap-2 sm:gap-3 -mt-3 sm:-mt-4"
          >
             <motion.div
              animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              <Crown className="h-4 w-4 sm:h-6 sm:w-6 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" />
            </motion.div>
            <div className="relative group">
              <div className="absolute inset-0 bg-amber-500/20 blur-2xl rounded-full group-hover:bg-amber-500/40 transition-all" />
              <div className="relative flex h-14 w-14 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-background border-2 border-amber-400/60 text-xl sm:text-3xl font-black text-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.15)]">
                {topThree[0].teamName.charAt(0)}
              </div>
              <div className="absolute -bottom-1 -right-1 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-amber-400 text-[10px] sm:text-xs font-black text-amber-900 ring-2 sm:ring-4 ring-background">1</div>
            </div>
            <div className="text-center">
              <p className="text-[11px] sm:text-[13px] font-black text-foreground truncate max-w-[80px] sm:max-w-[90px] uppercase tracking-tighter">{topThree[0].teamName}</p>
              <p className="text-[10px] sm:text-xs font-black text-primary">{topThree[0].points} PTS</p>
            </div>
          </motion.div>
        )}

        {/* 3rd Place */}
        {topThree[2] && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-1.5 sm:gap-2"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-amber-800/20 blur-xl rounded-full group-hover:bg-amber-800/40 transition-all" />
              <div className="relative flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-background border-2 border-amber-800/50 text-base sm:text-xl font-black text-amber-700">
                {topThree[2].teamName.charAt(0)}
              </div>
              <div className="absolute -bottom-1 -right-1 flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-amber-800 text-[8px] sm:text-[10px] font-bold text-foreground">3</div>
            </div>
            <div className="text-center">
              <p className="text-[10px] sm:text-[11px] font-bold text-foreground truncate max-w-[60px] sm:max-w-[70px] uppercase tracking-tighter">{topThree[2].teamName}</p>
              <p className="text-[9px] sm:text-[10px] font-bold text-muted-foreground">{topThree[2].points} PTS</p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Clean List */}
      <StaggerContainer className="p-2" staggerDelay={0.03}>
        {restEntries.map((entry) => {
          const rankChange = getRankChange(entry.rank, entry.previousRank)
          const RankChangeIcon = rankChange.icon
          const isHighlighted = entry.teamName === highlightTeam

          return (
            <motion.div
              key={entry.rank}
              variants={{
                hidden: { opacity: 0, y: 5 },
                visible: { opacity: 1, y: 0 },
              }}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-2.5 transition-all group",
                isHighlighted ? "bg-primary/20 border border-primary/30" : "hover:bg-white/5 border border-transparent"
              )}
            >
              <span className="w-5 text-[10px] font-black text-muted-foreground group-hover:text-foreground transition-colors">#{entry.rank}</span>
              
              <div className="flex-1 flex items-center gap-3 min-w-0">
                <div className="h-8 w-8 shrink-0 flex items-center justify-center rounded-full glass border border-border text-[10px] font-bold text-foreground">
                  {entry.teamName.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className={cn("truncate text-xs font-bold uppercase tracking-tight", isHighlighted ? "text-foreground" : "text-muted-foreground")}>
                    {entry.teamName}
                  </p>
                  <p className="truncate text-[9px] font-medium text-muted-foreground">{entry.collegeName}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                   <span className="text-xs font-black text-foreground">{entry.points}</span>
                   <span className="text-[8px] uppercase tracking-widest text-muted-foreground font-bold">Points</span>
                </div>
                <RankChangeIcon className={cn("h-3 w-3 shrink-0", rankChange.color)} />
              </div>
            </motion.div>
          )
        })}
      </StaggerContainer>

      {/* View All Button */}
      <div className="p-4 border-t border-white/5 text-center">
        <button className="text-[10px] uppercase font-black tracking-widest text-primary hover:text-primary/80 transition-colors">
          View Complete Leaderboard
        </button>
      </div>
    </AnimatedCard>
  )
}
