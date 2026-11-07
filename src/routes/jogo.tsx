import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Inventario } from "@/components/Inventario";
import { Etapas } from "@/components/GameShell";
import cena from "@/assets/cena-floresta.jpg";
import { etapaDaRodada, jogadoresMock, RODADAS_POR_ETAPA, TOTAL_RODADAS } from "@/lib/game";

export const Route = createFileRoute("/jogo")({
  validateSearch: (s: Record<string, unknown>) => ({ rodada: Math.min(TOTAL_RODADAS, Math.max(1, Number(s["rodada"]) || 1)) }),
  head: () => ({
    meta: [
      { title: "Em jogo — Arcana" },
      { name: "description", content: "Leia a história e vote na escolha do grupo." },
      { property: "og:title", content: "Em jogo — Arcana" },
      { property: "og:description", content: "A cena atual da campanha." },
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
  const [voto, setVoto] = useState<number | null>(null);
  const etapa = etapaDaRodada(rodada);

  const avancar = () => {
    setVoto(null);
    if (rodada >= TOTAL_RODADAS) { navigate({ to: "/fim" }); return; }
    if (rodada % RODADAS_POR_ETAPA === 0) { navigate({ to: "/cartas", search: { etapa: etapa + 1 } }); return; }
    navigate({ to: "/jogo", search: { rodada: rodada + 1 } });
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <img src={cena} alt="Estrada enluarada até um castelo em ruínas" width={1600} height={912} className="absolute inset-0 h-full w-full object-cover" />
      <div className="veil absolute inset-0" />
      <Inventario />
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
      <div className="relative z-10 mx-auto mt-auto w-full max-w-4xl px-4 pb-8 lg:pr-80">
        <div className="panel p-6">
          <p className="font-display text-primary">Narrador</p>
          <p className="mt-2 font-serif text-xl leading-relaxed md:text-2xl">
            A lua derrama prata sobre a estrada partida. Ao longe, as janelas do castelo ardem com uma luz que não deveria existir. A carta da etapa pulsa no bolso do grupo… o que vocês farão?
          </p>
        </div>
        <div className="mt-4 grid gap-3">
          {ESCOLHAS.map((e, i) => (
            <Button key={i} variant={voto === i ? "default" : "secondary"} size="lg" className="h-auto justify-between whitespace-normal py-4 text-left font-serif text-lg" onClick={() => setVoto(i)}>
              <span>{e.texto}</span>
              <span className="text-xs font-sans opacity-70">{e.attr}{voto === i && " · seu voto"}</span>
            </Button>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <Button disabled={voto === null} className="glow font-display tracking-widest" onClick={avancar}>Confirmar escolha</Button>
        </div>
      </div>
    </div>
  );
}
