"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Physics, useBox, usePlane } from "@react-three/cannon";
import { OrbitControls, Center } from "@react-three/drei";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AnimationClip } from "three";

// Definir tipos para os dados
type DiceType = "d4" | "d6" | "d8" | "d10" | "d12" | "d20";

interface DieProps {
  position: [number, number, number];
  value: number;
  type: DiceType;
}

interface DiceValueProps {
  position: [number, number, number];
  value: number;
}

// Componente para o dado
function Die({ position, value, type = "d6" }: DieProps) {
  const [ref, api] = useBox(() => ({
    mass: 50,
    position,
    rotation: [
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI,
    ],
  }));

  // Renderizar diferentes formas de dados com base no tipo
  const renderDie = () => {
    switch (type) {
      case "d4":
        return <tetrahedronGeometry children={value} args={[1, 0]} />;
      case "d8":
        return <octahedronGeometry children={value} args={[1, 0]} />;
      case "d12":
        return <dodecahedronGeometry children={value} args={[1, 0]} />;
      case "d20":
        return <icosahedronGeometry children={value} args={[1, 0]} />;
      case "d6":
      default:
        return (
          <boxGeometry
            children={value}
            sortFacesByMaterialIndex={true}
            args={[1, 1, 1]}
          />
        );
    }
  };

  return (
    <mesh ref={ref} castShadow receiveShadow>
      {renderDie()}
      <meshStandardMaterial color="#42b883" />
      {/* Indicador da face superior */}
      <group position={[0, 0, 1.1]}>
        <Center>
          <mesh>
            <meshBasicMaterial color="white" />
            {/* <sphereGeometry args={[0.3, 16, 16]}>{value}</sphereGeometry> */}
          </mesh>
        </Center>
      </group>
    </mesh>
  );
}

// Componente para o chão
function Floor() {
  // usePlane cria um plano físico para colisão
  const [ref] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, -2, 0],
    type: "Static" as "Static", // Importante: o chão deve ser estático
  }));

  return (
    <mesh ref={ref} receiveShadow>
      <planeGeometry args={[30, 30]} />
      <meshStandardMaterial color="#222" />
    </mesh>
  );
}

// Componente para as paredes para manter os dados na área
function Walls() {
  // Criar paredes para manter os dados dentro da área visível
  const wallProps = { mass: 0 }; // Paredes estáticas
  const wallThickness = 0.2;
  const wallHeight = 5;
  const areaSize = 15;

  const [backWall] = useBox(() => ({
    ...wallProps,
    position: [0, 0, -areaSize / 2],
    args: [areaSize, wallHeight, wallThickness],
  }));

  const [frontWall] = useBox(() => ({
    ...wallProps,
    position: [0, 0, areaSize / 2],
    args: [areaSize, wallHeight, wallThickness],
  }));

  const [leftWall] = useBox(() => ({
    ...wallProps,
    position: [-areaSize / 2, 0, 0],
    args: [wallThickness, wallHeight, areaSize],
  }));

  const [rightWall] = useBox(() => ({
    ...wallProps,
    position: [areaSize / 2, 0, 0],
    args: [wallThickness, wallHeight, areaSize],
  }));

  return (
    <>
      <mesh ref={backWall} visible={false}>
        <boxGeometry args={[areaSize, wallHeight, wallThickness]} />
        <meshStandardMaterial color="red" transparent opacity={0.1} />
      </mesh>
      <mesh ref={frontWall} visible={false}>
        <boxGeometry args={[areaSize, wallHeight, wallThickness]} />
        <meshStandardMaterial color="red" transparent opacity={0.1} />
      </mesh>
      <mesh ref={leftWall} visible={false}>
        <boxGeometry args={[wallThickness, wallHeight, areaSize]} />
        <meshStandardMaterial color="blue" transparent opacity={0.1} />
      </mesh>
      <mesh ref={rightWall} visible={false}>
        <boxGeometry args={[wallThickness, wallHeight, areaSize]} />
        <meshStandardMaterial color="blue" transparent opacity={0.1} />
      </mesh>
    </>
  );
}

// Componente para o valor do dado (separado do dado para evitar problemas com sombras)
function DiceValue({ position, value }: DiceValueProps) {
  // Em vez de usar Text3D que requer um arquivo de fonte, usamos um mesh simples
  return (
    <group position={position}>
      <mesh position={[0, 2, 0]}>
        <Center>
          <mesh>
            <meshBasicMaterial color="red" />
            <boxGeometry args={[0.5, 0.5, 0.1]} />
          </mesh>
        </Center>
      </mesh>
    </group>
  );
}

export default function DiceRoller3D() {
  const [diceValues, setDiceValues] = useState<number[]>([6]);
  const [diceType, setDiceType] = useState<DiceType>("d6");
  const [diceCount, setDiceCount] = useState<number>(1);
  const [isRolling, setIsRolling] = useState<boolean>(false);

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

    setDiceValues(newValues);

    // Simular o tempo de rolagem
    setTimeout(() => {
      setIsRolling(false);
    }, 1500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <Card className="mb-6">
        <CardContent>
          <div className="h-[400px] w-full mb-4 bg-gradient-to-b from-gray-900 to-gray-800 rounded-lg overflow-hidden">
            <Canvas
              shadows
              camera={{ position: [0, 5, 10], fov: 50 }}
              gl={{ antialias: true }}
            >
              <color attach="background" args={["#1a1a2e"]} />
              <ambientLight intensity={0.5} />
              <directionalLight
                position={[10, 10, 10]}
                intensity={1}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
              />
              <Physics
                gravity={[0, -9.81, 0]} // Gravidade normal da Terra
                defaultContactMaterial={{
                  friction: 0.9, // Aumentei o atrito para os dados não deslizarem muito
                  restitution: 0.1, // Reduzi a elasticidade para os dados não quicarem muito
                }}
                allowSleep={true} // Permitir que objetos "durmam" quando parados
                iterations={20} // Aumentar iterações para melhor estabilidade
                // broadphase="SAP"
                // frictionGravity={[0, -9.81, 0]}
                // axisIndex={0}
                // isPaused={!isRolling}
                // maxSubSteps={10}
                // quatNormalizeFast={true}
                // quatNormalizeSkip={8}
                // shouldInvalidate
                // size={10}
                // solver={"GS"}
                // tolerance={0.1}
                // stepSize={0.01}
              >
                {/* Importante: Floor deve vir ANTES dos dados para estabelecer o plano de colisão */}
                <Floor />

                {/* Adicionar paredes invisíveis para conter os dados */}
                <Walls />

                {/* Dados com posição inicial mais alta para dar tempo de cair */}
                {diceValues.map((value, i) => (
                  <Die
                    key={`die-${isRolling ? "rolling" : "static"}-${i}`}
                    position={
                      [
                        i * 2 - (diceValues.length - 1),
                        5 + Math.random() * 2, // Altura inicial mais alta
                        Math.random() * 2 - 1, // Pequena variação em Z
                      ] as [number, number, number]
                    }
                    value={value}
                    type={diceType}
                  />
                ))}
              </Physics>
              {!isRolling &&
                diceValues.map((value, i) => (
                  <DiceValue
                    key={`value-${i}`}
                    position={
                      [i * 2 - (diceValues.length - 1), 0, 0] as [
                        number,
                        number,
                        number
                      ]
                    }
                    value={value}
                  />
                ))}
              <OrbitControls />
            </Canvas>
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
        </CardContent>
      </Card>
    </div>
  );
}
