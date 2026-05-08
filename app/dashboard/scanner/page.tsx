"use client"

import { useState } from "react"
import { FadeIn, AnimatedCard } from "@/components/animated-card"
import { QrCode, Camera, CheckCircle2, XCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ScannerPage() {
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState<null | "success" | "error">(null)

  const handleScan = () => {
    setScanning(true)
    setResult(null)
    // Simulate scan
    setTimeout(() => {
      setScanning(false)
      setResult(Math.random() > 0.3 ? "success" : "error")
    }, 2000)
  }

  return (
    <div className="p-6 sm:p-8">
      <FadeIn>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Ticket Scanner</h1>
          <p className="text-muted-foreground">Verify participant entry for specific events</p>
        </div>
      </FadeIn>

      <div className="max-w-md mx-auto">
        <AnimatedCard className="p-0 overflow-hidden border-2 border-primary/20">
          <div className="aspect-square relative bg-black flex items-center justify-center">
            {scanning ? (
              <div className="absolute inset-0 z-10">
                <div className="w-full h-1 bg-primary/80 absolute top-0 animate-[scan_2s_ease-in-out_infinite]" />
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
              </div>
            ) : null}

            {result === "success" ? (
              <div className="flex flex-col items-center animate-in zoom-in-95 duration-300">
                <CheckCircle2 className="h-20 w-20 text-green-500 mb-4" />
                <h3 className="text-xl font-bold text-foreground">Access Granted</h3>
                <p className="text-green-400 text-sm">Participant: Alex Johnson</p>
              </div>
            ) : result === "error" ? (
              <div className="flex flex-col items-center animate-in zoom-in-95 duration-300">
                <XCircle className="h-20 w-20 text-destructive mb-4" />
                <h3 className="text-xl font-bold text-foreground">Invalid Ticket</h3>
                <p className="text-destructive text-sm">Ticket already scanned or expired</p>
              </div>
            ) : (
              <QrCode className="h-32 w-32 text-muted-foreground/20" />
            )}
          </div>
          
          <div className="p-6 bg-secondary/50 backdrop-blur-md">
            <Button 
              className={`w-full h-12 text-lg font-bold ${scanning ? "opacity-50 pointer-events-none" : "glow-primary"}`}
              onClick={handleScan}
            >
              {scanning ? (
                <>
                  <RefreshCw className="mr-2 h-5 w-5 animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <Camera className="mr-2 h-5 w-5" />
                  {result ? "Scan Next" : "Start Scanning"}
                </>
              )}
            </Button>
            <p className="text-center text-xs text-muted-foreground mt-4">
              Requires camera permissions. Ensure QR code is centered.
            </p>
          </div>
        </AnimatedCard>
      </div>
    </div>
  )
}
