import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Votantes, ResumoVotos } from "@/components/Votos";
import { useVotacao } from "@/lib/votacao";
import { Button } from "@/components/ui/button";
import { Inventario } from "@/components/Inventario";
import { Etapas } from "@/components/GameShell";
import { etapaDaRodada, jogadoresMock, RODADAS_POR_ETAPA, TOTAL_RODADAS } from "@/lib/game";
import { cenaDaRodada } from "@/lib/historia";

export const Route = createFileRoute("/jogo")({
  validateSearch: (s: Record<string, unknown>) => ({ rodada: Math.min(TOTAL_RODADAS, Math.max(1, Number(s["rodada"]) || 1)) }),
  head: () => ({
    meta: [
      { title: "Em jogo — Arcana" },
      { name: "description", content: "Leia a história e vote na escolha do grupo." },
      { property: "og:title", content: "Em jogo — Arcana" },
      { property: "og:description", content: "A cena atual da campanha." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Jogo,
});

const ESCOLHAS = [
  { texto: "Seguir pela estrada até os portões do castelo", attr: "Força" },
  { texto: "Esgueirar-se pela névoa da floresta", attr: "Agilidade" },
  { texto: "Decifrar as runas da lanterna antiga", attr: "Intelecto" },
];

function Jogo() {
  const { rodada } = Route.useSearch();
  const navigate = useNavigate();
  const { voto, votos, votar } = useVotacao(`rodada-${rodada}`);
  const etapa = etapaDaRodada(rodada);
  const cena = cenaDaRodada(rodada);

  const avancar = () => {
    if (rodada >= TOTAL_RODADAS) { navigate({ to: "/fim" }); return; }
    if (rodada % RODADAS_POR_ETAPA === 0) { navigate({ to: "/cartas", search: { etapa: etapa + 1 } }); return; }
    navigate({ to: "/jogo", search: { rodada: rodada + 1 } });
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <img key={rodada} src={cena.imagem} alt={`Cena da rodada ${rodada}`} width={1280} height={720} className="absolute inset-0 h-full w-full object-cover" />
      <div className="veil absolute inset-0" />
      <header className="relative z-10 mx-auto w-full max-w-6xl space-y-3 px-4 pt-4 pr-16">
        <div className="flex items-center justify-between text-sm">
          <span className="font-display text-primary">Etapa {etapa} · Rodada {rodada}/{TOTAL_RODADAS}</span>
          <div className="flex gap-2">
            {jogadoresMock.map((j) => (
              <span key={j.id} title={j.nome} className="flex h-8 w-8 items-center justify-center rounded-full border border-primary bg-card font-display text-xs">{j.nome[0]}</span>
            ))}
          </div>
        </div>
        <Etapas rodada={rodada} />
      </header>
      <div className="relative z-10 mx-auto mt-auto flex w-full max-w-6xl items-start gap-4 pt-24">
      <div className="min-w-0 flex-1 px-4 pb-8">
        <div className="panel p-6">
          <p className="font-display text-primary">Narrador</p>
          <p className="mt-2 font-serif text-xl leading-relaxed md:text-2xl">{cena.texto}</p>
        </div>
        <div className="mt-4 grid gap-3">
          {ESCOLHAS.map((e, i) => (
            <Button key={i} aria-pressed={voto === i} variant={voto === i ? "default" : "secondary"} size="lg" className="h-auto min-h-24 flex-col items-stretch gap-2 whitespace-normal py-3 text-left font-serif text-lg" onClick={() => votar(i)}>
              <span className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1"><span className="min-w-0">{e.texto}</span><span className="text-xs font-sans opacity-70">{e.attr}</span></span>
              <Votantes votos={votos} alternativa={i} />
            </Button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <ResumoVotos votos={votos} />
          <Button disabled={voto === null} className="glow font-display tracking-widest" onClick={avancar}>Confirmar escolha</Button>
        </div>
      </div>
      <Inventario />
      </div>
    </div>
  );
}
