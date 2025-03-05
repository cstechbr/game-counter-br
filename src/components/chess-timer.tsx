"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Settings,
  Play,
  Pause,
  RotateCcw,
  Flag,
  Sun,
  Moon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import GameHeader from "@/components/layout/game-header";
import { useTheme } from "./theme-provider";

type ChessTimerProps = {};

interface TimerSettings {
  initialTime: number; // em segundos
  increment: number; // em segundos
  moves: number; // número de movimentos para próximo controle
  nextTime: number; // tempo adicional após número de movimentos
}

export default function ChessTimer({}: ChessTimerProps) {
  const [settings, setSettings] = useState<TimerSettings>({
    initialTime: 5 * 60, // 5 minutos
    increment: 3, // 3 segundos
    moves: 40, // 40 movimentos
    nextTime: 30 * 60, // 30 minutos adicionais
  });

  const [isRunning, setIsRunning] = useState(false);
  const [activePlayer, setActivePlayer] = useState<1 | 2 | null>(null);
  const [player1Time, setPlayer1Time] = useState(settings.initialTime);
  const [player2Time, setPlayer2Time] = useState(settings.initialTime);
  const [player1Moves, setPlayer1Moves] = useState(0);
  const [player2Moves, setPlayer2Moves] = useState(0);
  const [player1Name, setPlayer1Name] = useState("Jogador 1");
  const [player2Name, setPlayer2Name] = useState("Jogador 2");
  const [gameOver, setGameOver] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && activePlayer && !gameOver) {
      interval = setInterval(() => {
        if (activePlayer === 1) {
          setPlayer1Time((time) => {
            if (time <= 0) {
              setGameOver(true);
              setIsRunning(false);
              return 0;
            }
            return time - 1;
          });
        } else {
          setPlayer2Time((time) => {
            if (time <= 0) {
              setGameOver(true);
              setIsRunning(false);
              return 0;
            }
            return time - 1;
          });
        }
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, activePlayer, gameOver]);

  const switchPlayer = () => {
    if (!isRunning) return;

    // Adicionar incremento
    if (activePlayer === 1) {
      setPlayer1Time((time) => time + settings.increment);
      setPlayer1Moves((moves) => {
        const newMoves = moves + 1;
        if (newMoves === settings.moves) {
          setPlayer1Time((time) => time + settings.nextTime);
        }
        return newMoves;
      });
    } else if (activePlayer === 2) {
      setPlayer2Time((time) => time + settings.increment);
      setPlayer2Moves((moves) => {
        const newMoves = moves + 1;
        if (newMoves === settings.moves) {
          setPlayer2Time((time) => time + settings.nextTime);
        }
        return newMoves;
      });
    }

    setActivePlayer(activePlayer === 1 ? 2 : 1);
  };

  const startGame = () => {
    setIsRunning(true);
    setActivePlayer(1);
    setGameOver(false);
  };

  const pauseGame = () => {
    setIsRunning(false);
  };

  const resetGame = () => {
    setPlayer1Time(settings.initialTime);
    setPlayer2Time(settings.initialTime);
    setPlayer1Moves(0);
    setPlayer2Moves(0);
    setIsRunning(false);
    setActivePlayer(null);
    setGameOver(false);
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${secs
        .toString()
        .padStart(2, "0")}`;
    }
    return `${minutes}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="container max-w-md mx-auto py-4 min-h-screen flex flex-col  justify-start items-center">
      <GameHeader title="Timer de Xadrez">
        {/* <Button variant="ghost" size="icon" onClick={() => setShowSettings(true)}>
          <Settings className="h-5 w-5" />
        </Button> */}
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
      </GameHeader>

      <div className="flex-1 flex flex-col gap-4">
        <motion.button
          className={cn(
            "flex-1 p-4 rounded-lg flex flex-col items-center justify-center",
            "transition-colors duration-200",
            activePlayer === 2 ? "bg-primary/10" : "bg-primary/5",
            "rotate-180"
          )}
          onClick={() => activePlayer === 2 && switchPlayer()}
          whileTap={activePlayer === 2 ? { scale: 0.98 } : {}}
        >
          <Input
            type="text"
            value={player2Name}
            onChange={(e) => setPlayer2Name(e.target.value)}
            className="text-center min-w-[300px] text-xl font-bold bg-transparent border-none rotate-180"
            disabled={isRunning}
          />
          <div className="text-4xl font-mono font-bold rotate-180">
            {formatTime(player2Time)}
          </div>
          <div className="text-base text-muted-foreground rotate-180">
            Movimentos: {player2Moves}
          </div>
        </motion.button>

        <div className="flex justify-center gap-2">
          <Button variant="outline" size="icon" onClick={resetGame}>
            <RotateCcw className="h-4 w-4" />
          </Button>

          <Button
            variant={isRunning ? "destructive" : "default"}
            onClick={isRunning ? pauseGame : startGame}
            disabled={gameOver}
          >
            {isRunning ? (
              <Pause className="h-4 w-4 mr-2" />
            ) : (
              <Play className="h-4 w-4 mr-2" />
            )}
            {isRunning ? "Pausar" : "Iniciar"}
          </Button>

          {/* <Button
            variant="outline"
            size="icon"
            onClick={() => setGameOver(true)}
            disabled={!isRunning}
          >
            <Flag className="h-4 w-4" />
          </Button> */}
        </div>

        <motion.button
          className={cn(
            "flex-1 p-4 rounded-lg flex flex-col items-center justify-center",
            "transition-colors duration-200",
            activePlayer === 1 ? "bg-primary/10" : "bg-primary/5"
          )}
          onClick={() => activePlayer === 1 && switchPlayer()}
          whileTap={activePlayer === 1 ? { scale: 0.98 } : {}}
        >
          <Input
            type="text"
            value={player1Name}
            onChange={(e) => setPlayer1Name(e.target.value)}
            className="text-center min-w-[300px] text-xl font-bold bg-transparent border-none"
            disabled={isRunning}
          />
          <div className="text-4xl font-mono font-bold">
            {formatTime(player1Time)}
          </div>
          <div className="text-base text-muted-foreground">
            Movimentos: {player1Moves}
          </div>
        </motion.button>
      </div>

      {/* {gameOver && (
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Fim de Jogo!</h2>
            <p className="text-lg mb-4">
              {player1Time === 0 ? player2Name : player1Name} venceu!
            </p>
            <Button onClick={resetGame}>Nova Partida</Button>
          </div>
        </div>
      )} */}
    </div>
  );
}
