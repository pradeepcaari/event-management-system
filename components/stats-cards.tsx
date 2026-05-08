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
    <AnimatedCard delay={delay} className="group relative overflow-hidden glass-card hover:border-primary/50 transition-all duration-300">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-foreground/5 group-hover:bg-primary/10 transition-colors">
            <Icon className={cn("h-5 w-5", iconColor)} />
          </div>
          {change !== undefined && (
            <span className={cn(
              "text-[10px] font-black tracking-tight px-2 py-0.5 rounded-full",
              isPositive ? "text-green-500 bg-green-500/10 dark:text-green-400 dark:bg-green-400/10" : "text-red-500 bg-red-500/10 dark:text-red-400 dark:bg-red-400/10"
            )}>
              {isPositive ? "+" : ""}{change}%
            </span>
          )}
        </div>

        <div>
          <p className="text-[10px] uppercase font-black tracking-[0.1em] text-muted-foreground group-hover:text-foreground transition-colors">
            {title}
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <motion.h4 
              className="text-2xl font-black text-foreground"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.2 }}
            >
              {value}
            </motion.h4>
            {changeLabel && <span className="text-[9px] font-bold text-muted-foreground lowercase">{changeLabel}</span>}
          </div>
        </div>
      </div>
      
      {/* Subtle Progress Bar-like accent */}
      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary group-hover:w-full transition-all duration-500" />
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
      staggerDelay={0.05}
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          variants={{
            hidden: { opacity: 0, y: 15 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <StatCard {...stat} delay={index * 0.05} />
        </motion.div>
      ))}
    </StaggerContainer>
  )
}
