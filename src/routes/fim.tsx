import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { GameShell } from "@/components/GameShell";
import { jogadoresMock } from "@/lib/game";

export const Route = createFileRoute("/fim")({
  head: () => ({
    meta: [
      { title: "Fim da campanha — Arcana" },
      { name: "description", content: "O destino do grupo foi selado após 20 rodadas." },
      { property: "og:title", content: "Fim da campanha — Arcana" },
      { property: "og:description", content: "Resumo final da campanha." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Fim,
});

function Fim() {
  return (
    <GameShell>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">20 rodadas · 4 etapas</p>
        <h1 className="text-gold mt-2 text-5xl md:text-7xl">O destino foi selado</h1>
        <p className="mt-4 max-w-lg font-serif text-xl italic text-muted-foreground">O castelo silencia. Cada escolha deixou sua marca.</p>
        <div className="mt-10 grid w-full max-w-2xl gap-3">
          {jogadoresMock.map((j) => (
            <div key={j.id} className="panel flex items-center justify-between px-5 py-3">
              <span className="font-display">{j.nome}</span>
              <span className="text-sm text-muted-foreground">{j.classe} · Sobreviveu</span>
            </div>
          ))}
        </div>
        <Button asChild size="lg" className="glow mt-10 font-display tracking-widest"><Link to="/">Nova campanha</Link></Button>
      </div>
    </GameShell>
  );
}
