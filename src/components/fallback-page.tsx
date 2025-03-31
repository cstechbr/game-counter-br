import SimpleDiceRoller from "@/components/simple-dice-roller";

export default function FallbackDicePage() {
  return (
    <div className="flex flex-col items-center justify-center gap-8 py-8">
      <h1 className="text-3xl font-bold text-center">Rolador de Dados</h1>
      <SimpleDiceRoller />
    </div>
  );
}
