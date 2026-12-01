import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { GameShell } from "@/components/GameShell";
import { definirCartaAtiva } from "@/lib/inventario";
import { Votantes, ResumoVotos } from "@/components/Votos";
import { useVotacao } from "@/lib/votacao";
import { baralho, jogadoresMock, sortearCartas, ETAPAS, RODADAS_POR_ETAPA, type Carta } from "@/lib/game";
import carta from "@/assets/cartas.jpg";

export const Route = createFileRoute("/cartas")({
  validateSearch: (s: Record<string, unknown>) => ({ etapa: Math.min(ETAPAS, Math.max(1, Number(s["etapa"]) || 1)) }),
  head: () => ({
    meta: [
      { title: "Tiragem de cartas — PanaPanã" },
      { name: "description", content: "O grupo escolhe 1 de 3 cartas de tarot e decide quem recebe seu destino." },
      { property: "og:title", content: "Tiragem de cartas — PanaPanã" },
      { property: "og:description", content: "Escolha a carta que moldará a próxima etapa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Cartas,
});

function TarotCard({ c, selected, onClick }: { c: Carta; selected: boolean; onClick: () => void }) {
  return (
    <Button variant="ghost" aria-pressed={selected} onClick={onClick} className={`tarot flex h-auto min-h-80 w-full flex-col items-center justify-between gap-4 whitespace-normal p-4 text-center transition-all duration-300 motion-safe:hover:-translate-y-2 ${selected ? "glow" : "opacity-85"}`}>
      <span className="font-display text-sm text-primary">{c.numeral}</span>
      <span className="text-6xl text-primary">{c.simbolo}</span>
      <div className="space-y-2">
        <p className="font-display text-lg">{c.nome}</p>
        <p className="text-xs text-blessing">✚ {c.beneficio}</p>
        <p className="text-xs text-destructive">✖ {c.malefício}</p>
      </div>
    </Button>
  );
}

function Cartas() {
  const { etapa } = Route.useSearch();
  const navigate = useNavigate();
  const [cartas, setCartas] = useState<Carta[]>(baralho.slice(0, 3));
  const { voto: sel, votos, votar } = useVotacao(`etapa-${etapa}`);
  const [alvo, setAlvo] = useState<string>("grupo");
  useEffect(() => { setCartas(sortearCartas()); setAlvo("grupo"); }, [etapa]);

  return (
    <GameShell bg={carta}>
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Etapa {etapa} de {ETAPAS}</p>
        <h2 className="mt-2 text-4xl">A tiragem do destino</h2>
        <p className="mt-2 font-serif text-lg italic text-muted-foreground">Escolham juntos uma carta entre as três</p>
      </div>
      <div className="mx-auto mt-10 grid w-full max-w-3xl gap-6 sm:grid-cols-3">
        {cartas.map((c, i) => <div key={c.nome} className="min-w-0 space-y-3"><TarotCard c={c} selected={sel === i} onClick={() => votar(i)} /><div aria-live="polite"><Votantes votos={votos} alternativa={i} /></div></div>)}
      </div>
      <div className="mx-auto mt-4 w-full max-w-3xl"><ResumoVotos votos={votos} /></div>
      {sel !== null && (
        <div className="panel mx-auto mt-10 w-full max-w-3xl p-6 animate-in fade-in slide-in-from-bottom-4">
          <h3 className="text-lg">Aplicar <span className="text-primary">{cartas[sel]?.nome}</span> a:</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant={alvo === "grupo" ? "default" : "secondary"} onClick={() => setAlvo("grupo")}>Todo o grupo</Button>
            {jogadoresMock.map((j) => (
              <Button key={j.id} variant={alvo === j.id ? "default" : "secondary"} onClick={() => setAlvo(j.id)}>{j.nome}</Button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-end gap-3 text-sm text-muted-foreground">
            <Button size="lg" className="glow font-display tracking-widest" onClick={() => { const c = cartas[sel]; if (c) definirCartaAtiva({ carta: c, alvo, etapa }); navigate({ to: "/jogo", search: { rodada: (etapa - 1) * RODADAS_POR_ETAPA + 1 } }); }}>
              Confirmar destino
            </Button>
          </div>
        </div>
      )}
    </GameShell>
  );
}
