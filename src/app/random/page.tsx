import RandomGenerator from "@/components/random-generator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RandomPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <RandomGenerator />
      <Accordion
        type="multiple"
        defaultValue={["item-1"]}
        className="mb-8 container max-w-[300px] md:max-w-[500px]"
      >
        <AccordionItem value="item-1">
          <AccordionTrigger>O Poder da Aleatoriedade</AccordionTrigger>
          <AccordionContent>
            <Card>
              <CardContent>
                <p>
                  Um gerador aleatório é uma ferramenta versátil com inúmeras
                  aplicações:
                </p>
                <ul className="list-disc list-inside mt-4 space-y-2">
                  <li>Ideal para sorteios e seleções imparciais</li>
                  <li>
                    Útil em jogos e atividades que requerem elementos
                    imprevisíveis
                  </li>
                  <li>Facilita a criação de senhas seguras e únicas</li>
                  <li>Auxilia em simulações e modelagens estatísticas</li>
                  <li>
                    Pode ser usado em técnicas de criatividade e brainstorming
                  </li>
                </ul>
                <p className="mt-4">
                  Explore as possibilidades infinitas da aleatoriedade com este
                  gerador!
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
                <CardTitle>Usos Criativos para o Gerador Aleatório</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    Crie playlists musicais aleatórias para descobrir novas
                    músicas
                  </li>
                  <li>
                    Use para atribuir tarefas ou responsabilidades de forma
                    justa em grupos
                  </li>
                  <li>
                    Gere combinações aleatórias de ingredientes para inspiração
                    culinária
                  </li>
                  <li>
                    Aplique em exercícios de escrita criativa para desafios
                    inesperados
                  </li>
                  <li>
                    Utilize em jogos de improvisação ou atividades de team
                    building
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
