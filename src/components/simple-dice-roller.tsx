"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6 } from "lucide-react";

type DiceType = "d4" | "d6" | "d8" | "d10" | "d12" | "d20";

// Componente alternativo sem 3D para caso o 3D não funcione
export default function SimpleDiceRoller() {
  const [diceValues, setDiceValues] = useState<number[]>([6]);
  const [diceType, setDiceType] = useState<DiceType>("d6");
  const [diceCount, setDiceCount] = useState<number>(1);
  const [isRolling, setIsRolling] = useState<boolean>(false);
  const [rollHistory, setRollHistory] = useState<
    { values: number[]; total: number; timestamp: Date }[]
  >([]);

  const rollDice = () => {
    setIsRolling(true);

    const maxValue: Record<DiceType, number> = {
      d4: 4,
      d6: 6,
      d8: 8,
      d10: 10,
      d12: 12,
      d20: 20,
    };

    const newValues = Array(diceCount)
      .fill(0)
      .map(() => Math.floor(Math.random() * maxValue[diceType]) + 1);

    setTimeout(() => {
      setDiceValues(newValues);
      setRollHistory((prev) => [
        {
          values: newValues,
          total: newValues.reduce((a, b) => a + b, 0),
          timestamp: new Date(),
        },
        ...prev.slice(0, 9), // Manter apenas os últimos 10 resultados
      ]);
      setIsRolling(false);
    }, 500);
  };

  const getDiceIcon = (value: number) => {
    switch (value) {
      case 1:
        return <Dice1 className="h-8 w-8" />;
      case 2:
        return <Dice2 className="h-8 w-8" />;
      case 3:
        return <Dice3 className="h-8 w-8" />;
      case 4:
        return <Dice4 className="h-8 w-8" />;
      case 5:
        return <Dice5 className="h-8 w-8" />;
      case 6:
        return <Dice6 className="h-8 w-8" />;
      default:
        return <span className="text-xl font-bold">{value}</span>;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <Card className="mb-6">
        <CardHeader className="pb-2">
          <CardTitle className="text-center text-2xl">
            Rolador de Dados caique
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center items-center h-[200px] w-full mb-4 bg-gradient-to-b from-gray-900 to-gray-800 rounded-lg">
            <div className="flex gap-4 flex-wrap justify-center">
              {diceValues.map((value, index) => (
                <div
                  key={index}
                  className={`h-16 w-16 flex items-center justify-center bg-primary text-primary-foreground rounded-lg shadow-lg ${
                    isRolling ? "animate-bounce" : ""
                  }`}
                >
                  {getDiceIcon(value)}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="dice-type" className="text-sm font-medium">
                    Tipo de Dado
                  </label>
                  <Select
                    value={diceType}
                    onValueChange={(value) => setDiceType(value as DiceType)}
                    disabled={isRolling}
                  >
                    <SelectTrigger id="dice-type">
                      <SelectValue placeholder="Selecione um dado" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="d4">D4</SelectItem>
                      <SelectItem value="d6">D6</SelectItem>
                      <SelectItem value="d8">D8</SelectItem>
                      <SelectItem value="d10">D10</SelectItem>
                      <SelectItem value="d12">D12</SelectItem>
                      <SelectItem value="d20">D20</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="dice-count" className="text-sm font-medium">
                    Quantidade
                  </label>
                  <Select
                    value={diceCount.toString()}
                    onValueChange={(value) =>
                      setDiceCount(Number.parseInt(value))
                    }
                    disabled={isRolling}
                  >
                    <SelectTrigger id="dice-count">
                      <SelectValue placeholder="Quantidade" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5].map((count) => (
                        <SelectItem key={count} value={count.toString()}>
                          {count}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button
                className="w-full h-12 text-lg"
                onClick={rollDice}
                disabled={isRolling}
              >
                {isRolling ? "Rolando..." : "Rolar Dados"}
              </Button>
            </div>
          </div>

          <div className="mt-4 p-3 border rounded-lg bg-card">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Resultado:</span>
              <div className="flex gap-2">
                {diceValues.map((value, index) => (
                  <span
                    key={index}
                    className="h-8 w-8 flex items-center justify-center rounded-full bg-secondary text-secondary-foreground font-bold"
                  >
                    {value}
                  </span>
                ))}
              </div>
              <span className="font-bold">
                Total: {diceValues.reduce((a, b) => a + b, 0)}
              </span>
            </div>
          </div>

          {rollHistory.length > 0 && (
            <div className="mt-4">
              <h3 className="text-sm font-medium mb-2">Histórico:</h3>
              <div className="space-y-2 max-h-[200px] overflow-y-auto">
                {rollHistory.map((roll, index) => (
                  <div
                    key={index}
                    className="p-2 border rounded-md flex justify-between items-center"
                  >
                    <div className="flex gap-1">
                      {roll.values.map((v, i) => (
                        <Badge key={i} variant="outline">
                          {v}
                        </Badge>
                      ))}
                    </div>
                    <span className="font-medium">Total: {roll.total}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
