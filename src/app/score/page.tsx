import ScoreTracker from "@/components/score-tracker";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ScorePage() {
  return (
    <div className="flex items-center justify-center flex-col gap-4">
      <ScoreTracker />
      <Accordion
        type="multiple"
        defaultValue={["item-1"]}
        className="mb-8 container max-w-[300px] md:max-w-[500px]"
      >
        <AccordionItem value="item-1">
          <AccordionTrigger>
            A Importância do Rastreamento de Pontuação
          </AccordionTrigger>
          <AccordionContent>
            <Card>
              <CardContent>
                <p>
                  Um rastreador de pontuação digital oferece várias vantagens:
                </p>
                <ul className="list-disc list-inside mt-4 space-y-2">
                  <li>Mantém um registro preciso e organizado dos pontos</li>
                  <li>
                    Elimina erros de cálculo manual e disputas sobre a pontuação
                  </li>
                  <li>
                    Permite foco maior no jogo e menos na contagem de pontos
                  </li>
                  <li>Facilita o acompanhamento de jogos e torneios longos</li>
                  <li>
                    Oferece uma visão clara do progresso e desempenho dos
                    jogadores
                  </li>
                </ul>
                <p className="mt-4">
                  Use este rastreador para tornar seus jogos e competições mais
                  organizados e divertidos!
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
                <CardTitle>Dicas para Usar o Rastreador de Pontuação</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    Defina claramente as regras de pontuação antes de iniciar o
                    jogo
                  </li>
                  <li>
                    Designe uma pessoa responsável por atualizar a pontuação
                    para evitar confusões
                  </li>
                  <li>
                    Use a função de histórico para revisar rodadas anteriores se
                    necessário
                  </li>
                  <li>
                    Aproveite as estatísticas para analisar o desempenho após o
                    jogo
                  </li>
                  <li>
                    Considere usar o rastreador em jogos casuais para praticar e
                    melhorar suas habilidades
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
