"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X, Send, Bot, User, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

// Sample FAQ knowledge base for the event chatbot
const FAQ_RESPONSES: Record<string, string> = {
  events: "We have several exciting events including: Tech Hackathon, Cultural Night, Sports Tournament, Music Festival, and Art Exhibition. Check the Events page for full details!",
  register: "To register for an event: 1) Log in to your account, 2) Browse the Events page, 3) Click 'Register' on your chosen event, 4) Fill in team details if required, 5) Get your QR ticket instantly!",
  tickets: "Your tickets are available in your Dashboard under 'My Tickets'. Each ticket has a unique QR code for entry. You can download or share your tickets directly from the app.",
  team: "Most events allow teams of 2-5 members. The team leader registers first, then invites members via email. All team members get individual QR tickets once the team is complete.",
  venue: "Events are held across campus venues including the Main Auditorium, Sports Complex, Open Air Theatre, and Tech Hub. Each event listing shows its specific venue.",
  schedule: "The fest runs from May 15-18, 2026. View the full schedule on our Schedule page or add events to your calendar from each event's detail page.",
  prizes: "Prizes vary by event! Hackathon winners get up to $5000, cultural events offer trophies and certificates, and sports winners receive medals. Check each event for specific prizes.",
  food: "Food stalls will be available throughout the venue. We have vegetarian, vegan, and non-veg options. Look for the Food Court markers on the venue map.",
  contact: "For support, email fest@university.edu or use this chatbot! For urgent issues during the event, visit the Help Desk near the main entrance.",
  parking: "Free parking is available in Lot A and Lot B. We recommend carpooling as spaces are limited. Bicycle parking is available near each venue.",
}

// Simple keyword matching for demo purposes
// In production, this would call an AI API like OpenAI or use the AI SDK
function getAIResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase()
  
  // Check for greetings
  if (lowerMessage.match(/^(hi|hello|hey|good morning|good evening)/)) {
    return "Hello! Welcome to the College Fest portal. I'm here to help you with event information, registration, tickets, and more. What would you like to know?"
  }
  
  // Check for thanks
  if (lowerMessage.match(/(thank|thanks|thx)/)) {
    return "You're welcome! Is there anything else you'd like to know about the fest?"
  }
  
  // Match keywords to FAQ responses
  for (const [keyword, response] of Object.entries(FAQ_RESPONSES)) {
    if (lowerMessage.includes(keyword)) {
      return response
    }
  }
  
  // Default response
  return "I can help you with information about events, registration, tickets, teams, venues, schedule, prizes, food, parking, and contact details. What would you like to know more about?"
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hi! I'm your AI assistant for the College Fest. Ask me anything about events, registration, tickets, or schedules!",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse = getAIResponse(userMessage.content)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: aiResponse,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const quickQuestions = [
    "How do I register?",
    "What events are there?",
    "Where are the venues?",
    "How do teams work?",
  ]

  return (
    <>
      {/* Chat Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
      >
        <Button
          onClick={() => setIsOpen(true)}
          className={cn(
            "h-14 w-14 rounded-full shadow-lg glow-primary",
            isOpen && "hidden"
          )}
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)]"
          >
            <div className="glass-card overflow-hidden rounded-2xl shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border/50 bg-primary/10 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Fest Assistant</h3>
                    <p className="text-xs text-muted-foreground">AI-powered help</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Messages */}
              <div className="h-[350px] overflow-y-auto p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "flex gap-3",
                        message.role === "user" && "flex-row-reverse"
                      )}
                    >
                      <div
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                          message.role === "assistant"
                            ? "bg-primary/20"
                            : "bg-accent/20"
                        )}
                      >
                        {message.role === "assistant" ? (
                          <Bot className="h-4 w-4 text-primary" />
                        ) : (
                          <User className="h-4 w-4 text-accent" />
                        )}
                      </div>
                      <div
                        className={cn(
                          "max-w-[75%] rounded-2xl px-4 py-2 text-sm",
                          message.role === "assistant"
                            ? "bg-secondary text-secondary-foreground"
                            : "bg-primary text-primary-foreground"
                        )}
                      >
                        {message.content}
                      </div>
                    </motion.div>
                  ))}

                  {/* Typing indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex gap-3"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
                        <Bot className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex items-center gap-1 rounded-2xl bg-secondary px-4 py-2">
                        <motion.span
                          className="h-2 w-2 rounded-full bg-muted-foreground"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ repeat: Infinity, duration: 0.6 }}
                        />
                        <motion.span
                          className="h-2 w-2 rounded-full bg-muted-foreground"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                        />
                        <motion.span
                          className="h-2 w-2 rounded-full bg-muted-foreground"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                        />
                      </div>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Quick Questions */}
              {messages.length <= 2 && (
                <div className="border-t border-border/50 px-4 py-2">
                  <p className="mb-2 text-xs text-muted-foreground">Quick questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {quickQuestions.map((question) => (
                      <button
                        key={question}
                        onClick={() => {
                          setInputValue(question)
                        }}
                        className="rounded-full bg-secondary/50 px-3 py-1 text-xs text-secondary-foreground transition-colors hover:bg-secondary"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="border-t border-border/50 p-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Ask me anything..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1 bg-secondary/50"
                  />
                  <Button
                    onClick={handleSend}
                    disabled={!inputValue.trim() || isTyping}
                    size="icon"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
