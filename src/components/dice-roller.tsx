"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6, RotateCcw, History } from "lucide-react"
import { cn } from "@/lib/utils"

interface DiceRoll {
  id: string
  value: number
  timestamp: Date
  diceType: number
}

const diceIcons = {
  1: <Dice1 className="h-8 w-8" />,
  2: <Dice2 className="h-8 w-8" />,
  3: <Dice3 className="h-8 w-8" />,
  4: <Dice4 className="h-8 w-8" />,
  5: <Dice5 className="h-8 w-8" />,
  6: <Dice6 className="h-8 w-8" />,
}

const diceTypes = [4, 6, 8, 10, 12, 20, 100]

export default function DiceRoller() {
  const [currentRoll, setCurrentRoll] = useState<number | null>(null)
  const [isRolling, setIsRolling] = useState(false)
  const [selectedDice, setSelectedDice] = useState<number>(6)
  const [rollHistory, setRollHistory] = useState<DiceRoll[]>([])
  const [showHistory, setShowHistory] = useState(false)

  // Carregar histórico salvo
  useEffect(() => {
    const savedHistory = localStorage.getItem("dice-roll-history")
    if (savedHistory) {
      try {
        const history = JSON.parse(savedHistory).map((roll: any) => ({
          ...roll,
          timestamp: new Date(roll.timestamp),
        }))
        setRollHistory(history)
      } catch (error) {
        console.error("Erro ao carregar histórico de dados:", error)
      }
    }
  }, [])

  // Salvar histórico automaticamente
  useEffect(() => {
    if (rollHistory.length > 0) {
      localStorage.setItem("dice-roll-history", JSON.stringify(rollHistory))
    }
  }, [rollHistory])

  const rollDice = async () => {
    setIsRolling(true)
    setCurrentRoll(null)

    // Animação de rolagem
    const rollDuration = 1000
    const rollInterval = 100
    const rollSteps = rollDuration / rollInterval

    for (let i = 0; i < rollSteps; i++) {
      await new Promise((resolve) => setTimeout(resolve, rollInterval))
      setCurrentRoll(Math.floor(Math.random() * selectedDice) + 1)
    }

    // Resultado final
    const finalRoll = Math.floor(Math.random() * selectedDice) + 1
    setCurrentRoll(finalRoll)
    setIsRolling(false)

    // Adicionar ao histórico
    const newRoll: DiceRoll = {
      id: Date.now().toString(),
      value: finalRoll,
      timestamp: new Date(),
      diceType: selectedDice,
    }

    setRollHistory((prev) => [newRoll, ...prev.slice(0, 49)]) // Manter apenas os últimos 50 rolls
  }

  const clearHistory = () => {
    setRollHistory([])
    localStorage.removeItem("dice-roll-history")
  }

  const getDiceDisplay = (value: number) => {
    if (selectedDice === 6 && value <= 6) {
      return diceIcons[value as keyof typeof diceIcons]
    }
    return <div className="text-4xl font-bold text-white">{value}</div>
  }

  const getDiceColor = (diceType: number) => {
    switch (diceType) {
      case 4:
        return "bg-red-500"
      case 6:
        return "bg-blue-500"
      case 8:
        return "bg-green-500"
      case 10:
        return "bg-yellow-500"
      case 12:
        return "bg-purple-500"
      case 20:
        return "bg-indigo-500"
      case 100:
        return "bg-pink-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="space-y-4">
      {/* Seleção do Tipo de Dado */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-center">Rolar Dados</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-4 gap-2">
            {diceTypes.map((sides) => (
              <Button
                key={sides}
                variant={selectedDice === sides ? "default" : "outline"}
                onClick={() => setSelectedDice(sides)}
                className="h-10 text-xs"
              >
                D{sides}
              </Button>
            ))}
          </div>

          {/* Área de Exibição do Dado */}
          <div className="flex flex-col items-center space-y-4">
            <motion.div
              className={cn(
                "w-24 h-24 rounded-lg flex items-center justify-center border-2",
                getDiceColor(selectedDice),
                "text-white",
              )}
              animate={isRolling ? { rotate: 360 } : { rotate: 0 }}
              transition={{ duration: 0.1, repeat: isRolling ? Number.POSITIVE_INFINITY : 0 }}
            >
              <AnimatePresence mode="wait">
                {currentRoll && (
                  <motion.div
                    key={currentRoll}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {getDiceDisplay(currentRoll)}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <Button onClick={rollDice} disabled={isRolling} size="lg" className="w-full">
              {isRolling ? "Rolando..." : `Rolar D${selectedDice}`}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Histórico */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5" />
              Histórico ({rollHistory.length})
            </CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowHistory(!showHistory)}>
                {showHistory ? "Ocultar" : "Mostrar"}
              </Button>
              {rollHistory.length > 0 && (
                <Button variant="outline" size="sm" onClick={clearHistory}>
                  <RotateCcw className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </CardHeader>

        {showHistory && (
          <CardContent>
            {rollHistory.length === 0 ? (
              <p className="text-center text-muted-foreground">Nenhuma rolagem ainda</p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {rollHistory.map((roll) => (
                  <motion.div
                    key={roll.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex justify-between items-center p-2 bg-muted rounded-lg"
                  >
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className={cn("text-white", getDiceColor(roll.diceType))}>
                        D{roll.diceType}
                      </Badge>
                      <span className="font-bold text-lg">{roll.value}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{roll.timestamp.toLocaleTimeString()}</span>
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        )}
      </Card>

      {/* Estatísticas Rápidas */}
      {rollHistory.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Estatísticas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">{rollHistory.length}</div>
                <div className="text-sm text-muted-foreground">Total de Rolagens</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">
                  {rollHistory.length > 0
                    ? Math.round((rollHistory.reduce((sum, roll) => sum + roll.value, 0) / rollHistory.length) * 10) /
                      10
                    : 0}
                </div>
                <div className="text-sm text-muted-foreground">Média</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
