"use client"

import { motion } from "framer-motion"
import { 
  Calendar, 
  Users, 
  Trophy, 
  Ticket,
  ArrowRight,
  Sparkles,
  Zap,
  Globe,
  ChevronRight
} from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AnimatedCard, FadeIn, StaggerContainer } from "@/components/animated-card"
import { AIChatbot } from "@/components/ai-chatbot"
import { ThemeToggle } from "@/components/theme-toggle"
import { Menu, X } from "lucide-react"

const features = [
  {
    icon: Calendar,
    title: "Event Discovery",
    description: "Browse and register for hackathons, cultural events, sports, and workshops",
  },
  {
    icon: Users,
    title: "Team Formation",
    description: "Create teams, invite members, and collaborate seamlessly",
  },
  {
    icon: Ticket,
    title: "QR Ticketing",
    description: "Get instant QR tickets for seamless event check-in",
  },
  {
    icon: Trophy,
    title: "Live Leaderboard",
    description: "Track real-time rankings and compete for top positions",
  },
]

const upcomingEvents = [
  { name: "Tech Hackathon", date: "May 15", category: "technical", spots: 24 },
  { name: "Cultural Night", date: "May 16", category: "cultural", spots: 100 },
  { name: "Sports Tournament", date: "May 17", category: "sports", spots: 48 },
  { name: "AI Workshop", date: "May 18", category: "workshop", spots: 30 },
]

const stats = [
  { value: "50+", label: "Events" },
  { value: "5000+", label: "Participants" },
  { value: "$25K", label: "Prize Pool" },
  { value: "4", label: "Days" },
]

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Background mesh gradient */}
      <div className="fixed inset-0 bg-mesh opacity-50" />
      
      {/* Animated background orbs */}
      <motion.div
        className="fixed left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />
      <motion.div
        className="fixed right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
        }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      />

      {/* Navigation */}
      <header className="relative z-10">
        <nav className="glass mx-4 mt-4 flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 sm:px-6 sm:py-4 lg:mx-auto">
          <div className="flex items-center gap-2 sm:gap-3">
            <motion.div
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 sm:h-10 sm:w-10 sm:rounded-xl"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <Sparkles className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
            </motion.div>
            <span className="text-base font-bold text-foreground sm:text-lg">College Fest</span>
          </div>
          
          <div className="hidden items-center gap-4 xl:gap-8 lg:flex">
            <Link href="#events" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Events
            </Link>
            <Link href="#schedule" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Schedule
            </Link>
            <Link href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              FAQ
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <div className="hidden sm:flex items-center gap-2">
              <Button variant="ghost" asChild size="sm" className="h-9">
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild size="sm" className="h-9">
                <Link href="/login">Get Started</Link>
              </Button>
            </div>
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass mx-4 mt-2 rounded-xl p-4 lg:hidden"
          >
            <div className="flex flex-col gap-3">
              <Link 
                href="#events" 
                className="rounded-lg px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Events
              </Link>
              <Link 
                href="#schedule" 
                className="rounded-lg px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Schedule
              </Link>
              <Link 
                href="#faq" 
                className="rounded-lg px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                FAQ
              </Link>
              <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
                <Button variant="outline" asChild className="w-full">
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild className="w-full">
                  <Link href="/login">Get Started</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <main className="relative z-10">
        <section className="mx-auto max-w-6xl px-6 py-24 text-center">
          <FadeIn>
            <motion.span
              className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm text-primary"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <Zap className="h-4 w-4" />
              May 15-18, 2026
            </motion.span>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="mt-6 text-balance text-5xl font-bold tracking-tight text-foreground sm:text-7xl">
              College Fest{" "}
              <span className="text-gradient">2026</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
              The ultimate celebration of innovation, creativity, and talent. Join thousands of participants 
              across 50+ events, compete for $25K in prizes, and create unforgettable memories.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="glow-primary" asChild>
                <Link href="/dashboard">
                  Explore Events
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="glass" asChild>
                <Link href="#schedule">
                  View Schedule
                </Link>
              </Button>
            </div>
          </FadeIn>

          {/* Stats */}
          <FadeIn delay={0.4}>
            <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="glass-card rounded-xl p-4 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <p className="text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* Features Section */}
        <section id="features" className="mx-auto max-w-6xl px-6 py-16">
          <FadeIn>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-foreground">Everything You Need</h2>
              <p className="mt-2 text-muted-foreground">
                A complete platform to manage your fest experience
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" staggerDelay={0.1}>
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <AnimatedCard 
                  variant="interactive" 
                  delay={index * 0.1}
                  className="h-full"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
                </AnimatedCard>
              </motion.div>
            ))}
          </StaggerContainer>
        </section>

        {/* Schedule Section */}
        <section id="schedule" className="mx-auto max-w-6xl px-6 py-16 border-t border-border/20">
          <FadeIn>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-foreground">Fest Schedule</h2>
              <p className="mt-2 text-muted-foreground">
                Plan your days with our detailed event timeline
              </p>
            </div>
          </FadeIn>
          <div className="mt-12 space-y-6">
            {["Day 1 - May 15", "Day 2 - May 16", "Day 3 - May 17", "Day 4 - May 18"].map((day, i) => (
              <AnimatedCard key={day} delay={i * 0.1} className="flex items-center justify-between p-6">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                    {i + 1}
                  </div>
                  <h3 className="font-bold text-lg">{day}</h3>
                </div>
                <div className="hidden sm:block h-px flex-1 mx-8 bg-border/50" />
                <Button variant="outline" size="sm">View Events</Button>
              </AnimatedCard>
            ))}
          </div>
        </section>

        {/* Upcoming Events Preview */}
        <section id="events" className="mx-auto max-w-6xl px-6 py-16">
          <FadeIn>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-foreground">Upcoming Events</h2>
                <p className="mt-2 text-muted-foreground">
                  Don&apos;t miss out on these exciting opportunities
                </p>
              </div>
              <Button variant="ghost" className="hidden sm:flex" asChild>
                <Link href="/dashboard/events">
                  View All
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </FadeIn>

          <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2" staggerDelay={0.1}>
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.name}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                <AnimatedCard variant="interactive" delay={index * 0.1}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                        event.category === "technical" ? "bg-blue-500/20 text-blue-400" :
                        event.category === "cultural" ? "bg-pink-500/20 text-pink-400" :
                        event.category === "sports" ? "bg-green-500/20 text-green-400" :
                        "bg-amber-500/20 text-amber-400"
                      }`}>
                        {event.category === "technical" ? <Globe className="h-5 w-5" /> :
                         event.category === "cultural" ? <Sparkles className="h-5 w-5" /> :
                         event.category === "sports" ? <Trophy className="h-5 w-5" /> :
                         <Zap className="h-5 w-5" />}
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{event.name}</h3>
                        <p className="text-sm text-muted-foreground">{event.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-primary">{event.spots} spots</p>
                      <p className="text-xs text-muted-foreground">available</p>
                    </div>
                  </div>
                </AnimatedCard>
              </motion.div>
            ))}
          </StaggerContainer>

          <FadeIn delay={0.5}>
            <div className="mt-8 text-center sm:hidden">
              <Button variant="outline" className="glass" asChild>
                <Link href="/dashboard/events">
                  View All Events
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </FadeIn>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="mx-auto max-w-6xl px-6 py-16">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground">Frequently Asked Questions</h2>
              <p className="mt-2 text-muted-foreground">
                Everything you need to know about the fest
              </p>
            </div>
          </FadeIn>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { q: "How do I register?", a: "Create an account and visit the dashboard to browse events." },
              { q: "Can I participate in multiple events?", a: "Yes, as long as the schedules don't overlap." },
              { q: "What is the team size limit?", a: "It varies by event, usually 2-5 members." },
              { q: "Is food provided?", a: "Yes, we have a multi-cuisine food court on campus." }
            ].map((item, i) => (
              <AnimatedCard key={i} delay={i * 0.1}>
                <h4 className="font-semibold mb-2">{item.q}</h4>
                <p className="text-sm text-muted-foreground">{item.a}</p>
              </AnimatedCard>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <AnimatedCard variant="glow" className="relative overflow-hidden text-center">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-accent/20" />
            <div className="relative py-8">
              <h2 className="text-3xl font-bold text-foreground">Ready to Join?</h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Register now to secure your spot in the most anticipated college fest of the year. 
                Early bird registrations get exclusive perks!
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" className="glow-primary" asChild>
                  <Link href="/dashboard">
                    Register Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </AnimatedCard>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/50">
          <div className="mx-auto max-w-6xl px-6 py-12">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <span className="font-bold text-foreground">College Fest 2026</span>
                  <p className="text-xs text-muted-foreground">Innovate. Create. Celebrate.</p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
                <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
                <Link href="#" className="hover:text-foreground transition-colors">Contact</Link>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* AI Chatbot */}
      <AIChatbot />
    </div>
  )
}
