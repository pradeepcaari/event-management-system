"use client"

import { motion } from "framer-motion"
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react"
import { AnimatedCard, StaggerContainer } from "@/components/animated-card"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon: LucideIcon
  iconColor?: string
  delay?: number
}

export function StatCard({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
  iconColor = "text-primary",
  delay = 0,
}: StatCardProps) {
  const isPositive = change && change > 0
  const isNegative = change && change < 0

  return (
    <AnimatedCard delay={delay} className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-2xl" />

      <div className="relative">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs sm:text-sm text-muted-foreground">{title}</p>
            <motion.p
              className="mt-1 text-2xl sm:text-3xl font-bold text-foreground"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: delay + 0.2, type: "spring" }}
            >
              {value}
            </motion.p>
          </div>
          <motion.div
            className={cn(
              "flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg sm:rounded-xl",
              "bg-gradient-to-br from-primary/20 to-accent/20"
            )}
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <Icon className={cn("h-5 w-5 sm:h-6 sm:w-6", iconColor)} />
          </motion.div>
        </div>

        {(change !== undefined || changeLabel) && (
          <div className="mt-4 flex items-center gap-2">
            {change !== undefined && (
              <span
                className={cn(
                  "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                  isPositive && "bg-green-500/20 text-green-500",
                  isNegative && "bg-red-500/20 text-red-500",
                  !isPositive && !isNegative && "bg-muted text-muted-foreground"
                )}
              >
                {isPositive && <TrendingUp className="h-3 w-3" />}
                {isNegative && <TrendingDown className="h-3 w-3" />}
                {isPositive && "+"}
                {change}%
              </span>
            )}
            {changeLabel && (
              <span className="text-xs text-muted-foreground">{changeLabel}</span>
            )}
          </div>
        )}
      </div>
    </AnimatedCard>
  )
}

interface StatsGridProps {
  stats: Array<{
    title: string
    value: string | number
    change?: number
    changeLabel?: string
    icon: LucideIcon
    iconColor?: string
  }>
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <StaggerContainer
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      staggerDelay={0.1}
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <StatCard {...stat} delay={index * 0.1} />
        </motion.div>
      ))}
    </StaggerContainer>
  )
}

// Mini stat for inline display
interface MiniStatProps {
  label: string
  value: string | number
  icon?: LucideIcon
}

export function MiniStat({ label, value, icon: Icon }: MiniStatProps) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-secondary/50 px-3 py-2">
      {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-semibold text-foreground">{value}</p>
      </div>
    </div>
  )
}
