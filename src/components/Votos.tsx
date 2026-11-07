import { jogadoresMock } from "@/lib/game";
import { votantesDaAlternativa, type Votos } from "@/lib/votacao";

export function Votantes({ votos, alternativa }: { votos: Votos; alternativa: number }) {
  const ids = votantesDaAlternativa(votos, alternativa);
  return (
    <span className="flex min-h-6 flex-wrap items-center gap-2 font-sans text-xs">
      <span>{ids.length} {ids.length === 1 ? "voto" : "votos"}</span>
      {ids.map((id) => {
        const jogador = jogadoresMock.find((j) => j.id === id);
        return jogador ? <span key={id} className="flex items-center gap-1"><span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full border border-current">{jogador.nome[0]}</span>{jogador.nome}</span> : null;
      })}
    </span>
  );
}

export function ResumoVotos({ votos }: { votos: Votos }) {
  const pendentes = jogadoresMock.filter((j) => votos[j.id] === undefined);
  return <p aria-live="polite" className="font-sans text-xs text-muted-foreground">{Object.keys(votos).length}/{jogadoresMock.length} votos{pendentes.length > 0 && ` · Aguardando: ${pendentes.map((j) => j.nome).join(", ")}`}</p>;
}