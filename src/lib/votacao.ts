import { useState } from "react";

export type Votos = Record<string, number>;

export function registrarVoto(votos: Votos, jogador: string, alternativa: number): Votos {
  return { ...votos, [jogador]: alternativa };
}

export function votantesDaAlternativa(votos: Votos, alternativa: number): string[] {
  return Object.keys(votos).filter((jogador) => votos[jogador] === alternativa);
}

/** Estado da demonstração; não representa votos de uma sala online. */
export function useVotacao(escopo: string) {
  const [estado, setEstado] = useState<{ escopo: string; votos: Votos }>({ escopo, votos: {} });
  const votos = estado.escopo === escopo ? estado.votos : {};
  const votar = (alternativa: number) => setEstado((anterior) => ({
    escopo,
    votos: registrarVoto(anterior.escopo === escopo ? anterior.votos : {}, "1", alternativa),
  }));
  return { votos, votar, voto: votos["1"] ?? null };
}