"use client";
import { motion } from "framer-motion";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Moon,
  Sun,
  Sparkles,
  Shell,
  HandMetal,
  Sword,
  Timer,
  Dice6,
  Zap,
  Hash,
  Table,
  Boxes,
} from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import Link from "next/link";
import Image from "next/image";

const games = [
  // {
  //   id: "tournament",
  //   name: "Torneios",
  //   description: "Crie torneios com seus amigos",
  //   icon: <HandMetal className="h-6 w-6" />,
  //   color: "from-slate-500 to-gray-600",
  //   href: "/tournament",
  // },
  {
    id: "magic",
    name: "Magic: The Gathering",
    description: "Contador de vida e dados para Magic",
    icon: <Shell className="h-6 w-6" />,
    color: "from-violet-500 to-purple-600",
    href: "/magic",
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
    id: "chess",
    name: "Timer de Xadrez",
    description: "Temporizador profissional para xadrez",
    icon: <Timer className="h-6 w-6" />,
    color: "from-blue-500 to-cyan-600",
    href: "/chess",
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
];

export default function Home() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="container min-h-screen max-w-4xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          {/* <Image src="/icon-512x512.png" alt="Game Counter BR" width={32} height={32} /> */}
          <Sparkles className="h-8 w-8 text-primary" />
          Game Counter BR
        </h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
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
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-10`}
                />
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {game.icon}
                    {game.name}
                  </CardTitle>
                  <CardDescription>{game.description}</CardDescription>
                </CardHeader>

                <CardFooter>
                  <Button
                    className={`w-full bg-gradient-to-r ${game.color} text-white`}
                  >
                    Iniciar
                  </Button>
                </CardFooter>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold">Sobre</h2>
        <p className="text-sm text-muted-foreground mt-2">
          Game Counter BR é um projeto de contador de pontos para Jogos.
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          Criado por <Link href="#">Caique Sousa</Link>
        </p>
        <div className="mt-2">
          <h3 className="text-lg font-bold">Sobre o Game Counter BR</h3>
          <p className="text-sm text-muted-foreground mt-2">
            Game Counter BR é uma aplicação progressiva (PWA) desenvolvida para
            ser uma extensão funcional e acessível dos jogos de mesa e cartas
            mais populares, oferecendo suporte direto aos jogadores com
            ferramentas práticas e intuitivas. Nosso principal objetivo é
            melhorar a experiência de jogo, facilitando a contagem de pontos,
            gerenciamento de tempo e rolagem de dados de forma moderna, rápida e
            confiável – tudo isso diretamente do seu navegador, com
            possibilidade de instalação no celular ou desktop.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            A ideia central do Game Counter BR é unificar diversas ferramentas
            auxiliares em um único ambiente, substituindo blocos de anotações,
            contadores físicos ou apps individuais por uma solução integrada,
            leve e sempre disponível.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            <h3 className="text-lg font-bold">Nossa missão</h3>A missão do Game
            Counter BR é tornar os jogos mais acessíveis, organizados e
            divertidos, usando o poder da tecnologia para eliminar frustrações
            comuns, como perda de pontuação, confusão nas regras ou falta de
            equipamentos. Queremos ser o companheiro digital ideal para
            jogadores casuais e entusiastas hardcore, oferecendo um produto
            gratuito, responsivo e constantemente atualizado com novas
            funcionalidades.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            <h3 className="text-lg font-bold">
              Por que escolher o Game Counter BR?
            </h3>
            <ul className="list-disc list-inside">
              <li>
                Interface moderna e responsiva, compatível com qualquer
                dispositivo
              </li>
              <li>Funciona offline após a instalação como PWA</li>
              <li>Alternância entre tema claro e escuro</li>
              <li>Leve, rápido e sem necessidade de login</li>
              <li>Desenvolvido com carinho pela comunidade gamer brasileira</li>
            </ul>
          </p>
        </div>
      </div>
    </div>
  );
}
