import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { GameShell } from "@/components/GameShell";
import { jogadoresMock, MAX_JOGADORES } from "@/lib/game";
import capa from "@/assets/capa.jpg";

export const Route = createFileRoute("/sala/$codigo")({
  head: ({ params }) => ({
    meta: [
      { title: `Sala ${params.codigo} — Arcana` },
      { name: "description", content: "Saguão da sala: aguarde os companheiros de jornada." },
      { property: "og:title", content: `Sala ${params.codigo} — PanaPanã` },
      { property: "og:description", content: "Saguão multiplayer do PanaPanã." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Sala,
});

function Sala() {
  const { codigo } = Route.useParams();
  const vagas = MAX_JOGADORES - jogadoresMock.length;
  
  return (
    <GameShell bg={capa}>
      <header className="flex items-center justify-between">
        <Link to="/" className="font-display text-gold text-xl">PANAPANÃ</Link>
        <div className="panel px-4 py-2 text-sm">Código: <span className="font-display tracking-[0.3em] text-primary">{codigo}</span></div>
      </header>
      <div className="flex flex-1 flex-col items-center justify-center">
        <h2 className="text-3xl">O círculo se forma</h2>
        <p className="mt-2 text-muted-foreground">{jogadoresMock.length}/{MAX_JOGADORES} jogadores</p>
        <div className="mt-8 grid w-full max-w-4xl grid-cols-2 gap-4 md:grid-cols-5">
          {jogadoresMock.map((j) => (
            <div key={j.id} className="panel flex flex-col items-center p-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary font-display text-2xl text-primary">{j.nome[0]}</div>
              <p className="mt-3 font-display">{j.nome}{j.host && " ♛"}</p>
              <p className="text-xs text-muted-foreground">{j.classe}</p>
              <span className={`mt-2 text-xs ${j.pronto ? "text-blessing" : "text-muted-foreground"}`}>{j.pronto ? "Pronto" : "Criando personagem…"}</span>
            </div>
          ))}
          {Array.from({ length: vagas }, (_, i) => (
            <div key={i} className="flex flex-col items-center justify-center rounded-lg border border-dashed p-4 text-sm text-muted-foreground">Vaga livre</div>
          ))}
        </div>
        <div className="mt-10 flex gap-3">
          <Button asChild variant="secondary" size="lg"><Link to="/personagem" search={{ codigo: codigo}}>Editar personagem</Link></Button>
          <Button asChild size="lg" className="glow font-display tracking-widest"><Link to="/cartas" search={{ etapa: 1 }}>Iniciar campanha</Link></Button>
        </div>
      </div>
    </GameShell>
  );
}
