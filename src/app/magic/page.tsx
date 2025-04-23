"use client";

import MagicCounter from "@/components/magic-counter";
import TurnTimer from "@/components/turn-timer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";

export default function MagicPage() {
  const [gameMode, setGameMode] = useState<"standard" | "commander">(
    "standard"
  );
  const [startingLife, setStartingLife] = useState(20);
  const [players, setPlayers] = useState([
    { id: 1, name: "Jogador 1" },
    { id: 2, name: "Jogador 2" },
  ]);

  return (
    <div className="flex flex-col gap-4 items-center justify-center">
      <MagicCounter
        gameMode={gameMode}
        startingLife={startingLife}
        onGameModeChange={setGameMode}
        onStartingLifeChange={setStartingLife}
      />
      {/* <Accordion type="single" collapsible className="my-8">
        <AccordionItem value="item-2">
          <AccordionTrigger>Timer de Turno</AccordionTrigger>
          <AccordionContent>
            <Card>
              <CardContent>
                <TurnTimer
                  players={players}
                  onTurnChange={(playerId) =>
                    console.log(`Turno do jogador ${playerId}`)
                  }
                />
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion> */}

      <Accordion
        type="multiple"
        defaultValue={["item-3"]}
        className="mt-8 container max-w-[300px] md:max-w-[500px]"
      >
        <AccordionItem value="item-3">
          <AccordionTrigger>Dicas de Uso</AccordionTrigger>
          <AccordionContent>
            <Card>
              <CardHeader>
                <CardTitle>Dicas para Usar o Contador de Vida</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    Familiarize-se com os diferentes modos de jogo e pontos de
                    vida iniciais
                  </li>
                  <li>
                    Use a função de histórico para revisar mudanças de vida
                    durante a partida
                  </li>
                  <li>
                    Pratique o uso rápido do contador para não atrasar o jogo
                  </li>
                  <li>
                    Considere usar um contador por jogador em partidas
                    multiplayer
                  </li>
                  <li>
                    Verifique sempre se todos os jogadores concordam com a
                    contagem de vida
                  </li>
                </ul>
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion
        type="multiple"
        defaultValue={["item-1"]}
        className="mb-8 container max-w-[300px] md:max-w-[500px]"
      >
        <AccordionItem value="item-1">
          <AccordionTrigger>
            A Importância do Contador de Vida em Magic
          </AccordionTrigger>
          <AccordionContent>
            <Card>
              <CardContent>
                <p>
                  Um contador de vida digital para Magic: The Gathering oferece
                  várias vantagens:
                </p>
                <ul className="list-disc list-inside mt-4 space-y-2">
                  <li>
                    Mantém um registro preciso dos pontos de vida de cada
                    jogador
                  </li>
                  <li>
                    Facilita o acompanhamento em formatos com pontos de vida
                    iniciais diferentes
                  </li>
                  <li>
                    Reduz a chance de erros de contagem durante partidas
                    intensas
                  </li>
                  <li>
                    Permite focar mais na estratégia do jogo e menos na
                    matemática
                  </li>
                  <li>
                    Ideal para torneios e jogos competitivos onde a precisão é
                    crucial
                  </li>
                </ul>
                <p className="mt-4">
                  Use este contador para melhorar sua experiência de jogo em
                  Magic: The Gathering!
                </p>
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
