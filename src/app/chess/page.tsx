import ChessTimer from "@/components/chess-timer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ChessPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <ChessTimer />
      <Accordion
        type="multiple"
        defaultValue={["item-1"]}
        className="mb-8 container max-w-[300px] md:max-w-[500px]"
      >
        <AccordionItem value="item-1">
          <AccordionTrigger>
            A Importância do Temporizador no Xadrez
          </AccordionTrigger>
          <AccordionContent>
            <Card>
              <CardContent>
                <p>
                  O temporizador de xadrez é uma ferramenta essencial para
                  jogadores de todos os níveis. Ele oferece diversos benefícios:
                </p>
                <ul className="list-disc list-inside mt-4 space-y-2">
                  <li>
                    Adiciona um elemento estratégico ao jogo, forçando decisões
                    rápidas
                  </li>
                  <li>Garante que as partidas tenham uma duração razoável</li>
                  <li>
                    Ajuda a desenvolver habilidades de gerenciamento de tempo
                  </li>
                  <li>Simula condições de torneios oficiais</li>
                  <li>Torna o jogo mais emocionante e desafiador</li>
                </ul>
                <p className="mt-4">
                  Use este temporizador para melhorar suas habilidades e tornar
                  suas partidas de xadrez mais dinâmicas e competitivas.
                </p>
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion
        type="multiple"
        defaultValue={["item-2"]}
        className="mt-8 container max-w-[300px] md:max-w-[500px]"
      >
        <AccordionItem value="item-2">
          <AccordionTrigger>Dicas de Uso</AccordionTrigger>
          <AccordionContent>
            <Card>
              <CardHeader>
                <CardTitle>
                  Como Usar o Temporizador de Xadrez Eficientemente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    Comece com tempos mais longos e diminua gradualmente à
                    medida que melhora suas habilidades
                  </li>
                  <li>
                    Pratique diferentes formatos de tempo para se adaptar a
                    vários estilos de jogo
                  </li>
                  <li>
                    Use o temporizador mesmo em partidas casuais para
                    desenvolver o senso de urgência
                  </li>
                  <li>
                    Aprenda a balancear a qualidade das jogadas com a velocidade
                    de decisão
                  </li>
                  <li>
                    Familiarize-se com as regras de tempo em torneios oficiais
                  </li>
                </ul>
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
