"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Settings, Play, Pause, RotateCcw } from "lucide-react"

interface TurnTimerProps {
  players: { id: number; name: string }[]
  onTurnChange?: (playerId: number) => void
}

export default function TurnTimer({ players, onTurnChange }: TurnTimerProps) {
  const [isRunning, setIsRunning] = useState(false)
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutos por padrão
  const [currentPlayer, setCurrentPlayer] = useState(0)
  const [turnDuration, setTurnDuration] = useState(300)
  const [showSettings, setShowSettings] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      nextTurn()
    }

    return () => clearInterval(interval)
  }, [isRunning, timeLeft])

  const toggleTimer = () => {
    setIsRunning(!isRunning)
  }

  const resetTimer = () => {
    setTimeLeft(turnDuration)
    setIsRunning(false)
  }

  const nextTurn = () => {
    const nextPlayer = (currentPlayer + 1) % players.length
    setCurrentPlayer(nextPlayer)
    setTimeLeft(turnDuration)
    onTurnChange?.(players[nextPlayer].id)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 flex items-center gap-4">
        <div className="text-sm font-medium">
          Turno: {players[currentPlayer]?.name || `Jogador ${currentPlayer + 1}`}
        </div>
        <div className="text-2xl font-bold font-mono">{formatTime(timeLeft)}</div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" onClick={toggleTimer}>
          {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>

        <Button variant="outline" size="icon" onClick={resetTimer}>
          <RotateCcw className="h-4 w-4" />
        </Button>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Configurações do Timer</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Duração do Turno (segundos)</Label>
                <Input
                  type="number"
                  value={turnDuration}
                  onChange={(e) => {
                    const value = Number.parseInt(e.target.value)
                    if (!isNaN(value) && value > 0) {
                      setTurnDuration(value)
                      setTimeLeft(value)
                    }
                  }}
                />
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

