"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Minus, X, Settings2, Save, Moon, Sun } from "lucide-react"
import GameHeader from "@/components/layout/game-header"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { useTheme } from "./theme-provider"

// Atributos padrão disponíveis
const defaultAttributes = [
  { id: "points", name: "Pontos", icon: "🎯" },
  { id: "life", name: "Vida", icon: "❤️" },
  { id: "energy", name: "Energia", icon: "⚡" },
  { id: "strength", name: "Força", icon: "💪" },
  { id: "defense", name: "Defesa", icon: "🛡️" },
  { id: "agility", name: "Agilidade", icon: "🏃" },
  { id: "stamina", name: "Stamina", icon: "🔋" },
  { id: "vitality", name: "Vitalidade", icon: "💝" },
  { id: "intelligence", name: "Inteligência", icon: "🧠" },
  { id: "dexterity", name: "Destreza", icon: "🎯" },
]

interface Player {
  id: number
  name: string
  attributes: Record<string, number>
}

interface CustomAttribute {
  id: string
  name: string
  icon: string
}

export default function ScoreTracker() {
  const [players, setPlayers] = useState<Player[]>([])
  const [activeAttributes, setActiveAttributes] = useState<string[]>(["points"])
  const [customAttributes, setCustomAttributes] = useState<CustomAttribute[]>([])
  const [showSettings, setShowSettings] = useState(false)
  const [newAttributeName, setNewAttributeName] = useState("")
  const [newAttributeIcon, setNewAttributeIcon] = useState("")
  const { theme, setTheme } = useTheme()

  const addPlayer = () => {
    const newPlayer: Player = {
      id: Date.now(),
      name: `Jogador ${players.length + 1}`,
      attributes: Object.fromEntries([...activeAttributes].map((attr) => [attr, 0])),
    }
    setPlayers([...players, newPlayer])
  }

  const removePlayer = (playerId: number) => {
    setPlayers(players.filter((p) => p.id !== playerId))
  }

  const updatePlayerName = (playerId: number, name: string) => {
    setPlayers(players.map((player) => (player.id === playerId ? { ...player, name } : player)))
  }

  const updatePlayerAttribute = (playerId: number, attributeId: string, change: number) => {
    setPlayers(
      players.map((player) =>
        player.id === playerId
          ? {
              ...player,
              attributes: {
                ...player.attributes,
                [attributeId]: (player.attributes[attributeId] || 0) + change,
              },
            }
          : player,
      ),
    )
  }

  const toggleAttribute = (attributeId: string) => {
    setActiveAttributes((current) =>
      current.includes(attributeId) ? current.filter((id) => id !== attributeId) : [...current, attributeId],
    )
  }

  const addCustomAttribute = () => {
    if (newAttributeName && newAttributeIcon) {
      const id = newAttributeName.toLowerCase().replace(/\s+/g, "_")
      setCustomAttributes([...customAttributes, { id, name: newAttributeName, icon: newAttributeIcon }])
      setActiveAttributes([...activeAttributes, id])
      setNewAttributeName("")
      setNewAttributeIcon("")
    }
  }

  const getAllAttributes = () => [...defaultAttributes, ...customAttributes]

  return (
    <div className="container max-w-4xl mx-auto py-4 min-h-screen">
      <GameHeader title="Marcador de Pontos para RPG e Jogos">
        <div className="flex justify-between items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setShowSettings(true)}>
            <Settings2 className="h-5 w-5" />
          </Button>
        </div>
      </GameHeader>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Button onClick={addPlayer}>
            <Plus className="h-4 w-4 mr-2" />
            Adicionar Jogador
          </Button>
        </div>

        <div className="relative overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="p-4 text-left">Jogador</th>
                {activeAttributes.map((attrId) => {
                  const attr = getAllAttributes().find((a) => a.id === attrId)
                  return (
                    <th key={attrId} className="p-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <span>{attr?.icon}</span>
                        <span>{attr?.name}</span>
                      </div>
                    </th>
                  )
                })}
                <th className="p-4 w-20"></th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {players.map((player, index) => (
                  <motion.tr
                    key={player.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className={cn("border-b transition-colors", index % 2 === 0 ? "bg-background" : "bg-muted/50")}
                  >
                    <td className="p-4">
                      <Input
                        value={player.name}
                        onChange={(e) => updatePlayerName(player.id, e.target.value)}
                        className="w-full"
                      />
                    </td>
                    {activeAttributes.map((attrId) => (
                      <td key={attrId} className="p-4">
                        <div className="flex items-center justify-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updatePlayerAttribute(player.id, attrId, -1)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-12 text-center font-mono text-lg">{player.attributes[attrId] || 0}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updatePlayerAttribute(player.id, attrId, 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    ))}
                    <td className="p-4">
                      <Button variant="ghost" size="icon" onClick={() => removePlayer(player.id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Configurar Atributos</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {getAllAttributes().map((attr) => (
                <div
                  key={attr.id}
                  className={cn(
                    "flex items-center justify-between p-2 rounded-lg",
                    activeAttributes.includes(attr.id) ? "bg-primary/20" : "bg-muted",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span>{attr.icon}</span>
                    <span>{attr.name}</span>
                  </div>
                  <Switch
                    checked={activeAttributes.includes(attr.id)}
                    onCheckedChange={() => toggleAttribute(attr.id)}
                  />
                </div>
              ))}
            </div>

            <div className="border-t pt-4">
              <h4 className="font-medium mb-2">Adicionar Novo Atributo</h4>
              <div className="flex gap-2">
                <div className="flex-1">
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    value={newAttributeName}
                    onChange={(e) => setNewAttributeName(e.target.value)}
                    placeholder="Ex: Mana"
                  />
                </div>
                <div className="w-24">
                  <Label htmlFor="icon">Ícone</Label>
                  <Input
                    id="icon"
                    value={newAttributeIcon}
                    onChange={(e) => setNewAttributeIcon(e.target.value)}
                    placeholder="🔮"
                  />
                </div>
                <Button className="self-end" onClick={addCustomAttribute}>
                  <Save className="h-4 w-4 mr-2" />
                  Adicionar
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

