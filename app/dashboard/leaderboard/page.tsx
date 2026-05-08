"use client"

import { FadeIn } from "@/components/animated-card"
import { Leaderboard } from "@/components/leaderboard"

const mockLeaderboard = [
  { rank: 1, previousRank: 2, teamName: "Binary Bandits", collegeName: "MIT", points: 2450, eventsWon: 5 },
  { rank: 2, previousRank: 1, teamName: "Code Crusaders", collegeName: "Stanford", points: 2380, eventsWon: 4 },
  { rank: 3, previousRank: 3, teamName: "Pixel Pirates", collegeName: "Berkeley", points: 2250, eventsWon: 4 },
  { rank: 4, previousRank: 5, teamName: "Data Dragons", collegeName: "Carnegie Mellon", points: 2100, eventsWon: 3 },
  { rank: 5, previousRank: 4, teamName: "Neural Knights", collegeName: "Caltech", points: 2050, eventsWon: 3 },
]

export default function LeaderboardPage() {
  return (
    <div className="p-6 sm:p-8">
      <FadeIn>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Global Leaderboard</h1>
          <p className="text-muted-foreground">See how teams are performing across all events</p>
        </div>
      </FadeIn>

      <div className="max-w-4xl">
        <Leaderboard entries={mockLeaderboard} highlightTeam="Code Crusaders" />
      </div>
    </div>
  )
}
