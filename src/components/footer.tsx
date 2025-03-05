export default function Footer() {
  return (
    <footer className="bg-black/60 text-white py-2">
      <div className="container mx-auto px-6">
        <p className="text-center text-sm">
          © Copyright {new Date().getFullYear()} Game Counter BR Todos os
          direitos reservados. - Desenvolvido por: CS Tech
        </p>
      </div>
    </footer>
  );
}
