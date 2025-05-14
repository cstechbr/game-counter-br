'use client'
import DiceDebug from "@/components/dice-debug";
import DiceRoller3D from "@/components/dice-roller-3d";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DicePage() {
  return (
    <div className="flex flex-col items-center justify-center gap-8 py-8">
      <h1 className="text-3xl font-bold text-center">Rolador de Dados 3D</h1>

      <DiceDebug />

      <DiceRoller3D />

      <Accordion
        type="multiple"
        defaultValue={["item-1"]}
        className="mb-8 container max-w-[300px] md:max-w-[500px]"
      >
        <AccordionItem value="item-1">
          <AccordionTrigger>
            A Versatilidade do Rolador de Dados
          </AccordionTrigger>
          <AccordionContent>
            <Card>
              <CardContent>
                <p>
                  Um rolador de dados digital é uma ferramenta versátil com
                  múltiplas aplicações:
                </p>
                <ul className="list-disc list-inside mt-4 space-y-2">
                  <li>
                    Ideal para jogos de RPG, tabuleiro e cartas que utilizam
                    dados
                  </li>
                  <li>
                    Facilita a tomada de decisões aleatórias em diversos
                    contextos
                  </li>
                  <li>Permite simular probabilidades e estudar estatísticas</li>
                  <li>Útil em atividades educacionais e de treinamento</li>
                  <li>
                    Substitui dados físicos quando estes não estão disponíveis
                  </li>
                </ul>
                <p className="mt-4">
                  Use este rolador de dados para adicionar um elemento de
                  aleatoriedade aos seus jogos e atividades!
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
          <AccordionTrigger>Usos Criativos</AccordionTrigger>
          <AccordionContent>
            <Card>
              <CardHeader>
                <CardTitle>Usos Criativos para o Rolador de Dados</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    Crie desafios aleatórios para exercícios físicos ou mentais
                  </li>
                  <li>Use em brainstormings para gerar ideias aleatórias</li>
                  <li>Aplique em jogos de improvisação teatral</li>
                  <li>
                    Utilize para sortear tarefas domésticas entre membros da
                    família
                  </li>
                  <li>
                    Empregue em atividades de team building em ambientes
                    corporativos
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
