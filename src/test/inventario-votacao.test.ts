import { describe, expect, it } from "vitest";
import { objetosDoDono, substituirCarta, type Objeto } from "@/lib/inventario";
import { baralho } from "@/lib/game";
import { registrarVoto, votantesDaAlternativa } from "@/lib/votacao";

describe("Inventário", () => {
  const objetos: Objeto[] = [
    { nome: "Lanterna", icone: "", descricao: "", dono: "grupo" },
    { nome: "Carta", icone: "", descricao: "", dono: "1" },
  ];
  it("separa os itens coletivos dos itens de cada jogador", () => {
    expect(objetosDoDono(objetos, "grupo").map((o) => o.nome)).toEqual(["Lanterna"]);
    expect(objetosDoDono(objetos, "1").map((o) => o.nome)).toEqual(["Carta"]);
    expect(objetosDoDono(objetos, "2")).toEqual([]);
  });
  it("substitui a carta anterior mesmo quando muda o destinatário", () => {
    const primeira = baralho[0];
    const segunda = baralho[1];
    if (!primeira || !segunda) throw new Error("Baralho incompleto");
    const estado = substituirCarta({ cartaAtiva: { carta: primeira, alvo: "grupo", etapa: 1 }, objetos }, { carta: segunda, alvo: "2", etapa: 2 });
    expect(estado.cartaAtiva).toEqual({ carta: segunda, alvo: "2", etapa: 2 });
    expect(estado.objetos).toEqual(objetos);
  });
});

describe("Votação pública", () => {
  it("identifica os jogadores em cada alternativa", () => {
    const votos = registrarVoto(registrarVoto({}, "1", 0), "2", 1);
    expect(votantesDaAlternativa(votos, 0)).toEqual(["1"]);
    expect(votantesDaAlternativa(votos, 1)).toEqual(["2"]);
    expect(votantesDaAlternativa(votos, 2)).toEqual([]);
  });
  it("move o jogador sem duplicar seu voto ao trocar de alternativa", () => {
    const votos = registrarVoto({ "1": 0, "2": 0 }, "1", 2);
    expect(votantesDaAlternativa(votos, 0)).toEqual(["2"]);
    expect(votantesDaAlternativa(votos, 2)).toEqual(["1"]);
    expect(Object.keys(votos)).toHaveLength(2);
  });
});