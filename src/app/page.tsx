"use client"
import { motion } from "framer-motion"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Moon, Sun, Sparkles, Sword, Timer, Dice6, Zap, Hash, Table } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import Link from "next/link"
import Image from "next/image"

const games = [
  {
    id: "magic",
    name: "Magic: The Gathering",
    description: "Contador de vida e dados para Magic",
    icon: <Sword className="h-6 w-6" />,
    color: "from-violet-500 to-purple-600",
    href: "/magic",
  },
  {
    id: "chess",
    name: "Timer de Xadrez",
    description: "Temporizador profissional para xadrez",
    icon: <Timer className="h-6 w-6" />,
    color: "from-blue-500 to-cyan-600",
    href: "/chess",
  },
  {
    id: "pokemon",
    name: "Pokémon TCG",
    description: "Contador de dano para Pokémon Trading Card Game",
    icon: <Zap className="h-6 w-6" />,
    color: "from-yellow-500 to-red-600",
    href: "/pokemon",
  },
  {
    id: "dice",
    name: "Rolador de Dados",
    description: "Dados 3D de RPG (d4, d6, d8, d10, d12, d20)",
    icon: <Dice6 className="h-6 w-6" />,
    color: "from-green-500 to-emerald-600",
    href: "/dice",
  },
  {
    id: "random",
    name: "Números Aleatórios",
    description: "Gerador de números aleatórios e sequências",
    icon: <Hash className="h-6 w-6" />,
    color: "from-pink-500 to-rose-600",
    href: "/random",
  },
  {
    id: "score",
    name: "Contador de Pontos",
    description: "Contador de pontos de RPG",
    icon: <Table className="h-6 w-6" />,
    color: "from-red-500 to-green-600",
    href: "/score",
  },
]

export default function Home() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="container min-h-screen max-w-4xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          {/* <Image src="/icon-512x512.png" alt="Game Counter BR" width={32} height={32} /> */}
          <Sparkles className="h-8 w-8 text-primary" />
          Game Counter BR
        </h1>
        <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 ">
        {games.map((game) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href={game.href}>
              <Card className="relative overflow-hidden h-full transition-transform hover:scale-105">
                <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-10`} />
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {game.icon}
                    {game.name}
                  </CardTitle>
                  <CardDescription>{game.description}</CardDescription>
                </CardHeader>

                <CardFooter>
                  <Button className={`w-full bg-gradient-to-r ${game.color} text-white`}>Iniciar</Button>
                </CardFooter>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

