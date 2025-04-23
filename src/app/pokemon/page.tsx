import PokemonCounter from "@/components/pokemon-counter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PokemonPage() {
  return (
    <div className="flex flex-col items-center justify-between gap-4">
      <PokemonCounter />
      <Accordion
        type="multiple"
        defaultValue={["item-1"]}
        className="mb-8 container max-w-[300px] md:max-w-[500px]"
      >
        <AccordionItem value="item-1">
          <AccordionTrigger>Sobre o Contador Pokémon</AccordionTrigger>
          <AccordionContent>
            <Card>
              <CardHeader>
                <CardTitle>A Utilidade do Contador Pokémon</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Um contador Pokémon digital é uma ferramenta valiosa para
                  treinadores de todas as idades:
                </p>
                <ul className="list-disc list-inside mt-4 space-y-2">
                  <li>
                    Ajuda a manter o controle de HP, PP e status de cada Pokémon
                  </li>
                  <li>Facilita o gerenciamento de itens durante as batalhas</li>
                  <li>
                    Permite um acompanhamento mais preciso das estratégias de
                    batalha
                  </li>
                  <li>Ideal para torneios e batalhas competitivas</li>
                  <li>
                    Melhora a experiência de jogo, permitindo foco na estratégia
                  </li>
                </ul>
                <p className="mt-4">
                  Use este contador para elevar seu nível como treinador
                  Pokémon!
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
                <CardTitle>Estratégias para Usar o Contador Pokémon</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    Mantenha-se atualizado com as estatísticas de seus Pokémon
                    favoritos
                  </li>
                  <li>
                    Use o contador para planejar suas estratégias de batalha com
                    antecedência
                  </li>
                  <li>
                    Pratique o uso rápido do contador para não perder tempo
                    durante as batalhas
                  </li>
                  <li>
                    Utilize as informações do contador para tomar decisões
                    táticas sobre trocas e uso de itens
                  </li>
                  <li>
                    Compare as estatísticas de diferentes Pokémon para montar
                    times equilibrados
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
