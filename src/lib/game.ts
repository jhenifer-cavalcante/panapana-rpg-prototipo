export const MAX_JOGADORES = 5;
export const TOTAL_RODADAS = 20;
export const RODADAS_POR_ETAPA = 5;
export const ETAPAS = TOTAL_RODADAS / RODADAS_POR_ETAPA;

export const ATRIBUTOS = ["Força", "Agilidade", "Intelecto", "Carisma", "Espírito"] as const;
export type Atributo = (typeof ATRIBUTOS)[number];
export const PONTOS_ATRIBUTO = 15;

export const etapaDaRodada = (rodada: number) => Math.ceil(rodada / RODADAS_POR_ETAPA);

export type Jogador = { id: string; nome: string; classe: string; pronto: boolean; host?: boolean };

export const jogadoresMock: Jogador[] = [
  { id: "1", nome: "Você", classe: "Andarilha", pronto: true, host: true },
  { id: "2", nome: "Corvo", classe: "Ladino", pronto: true },
  { id: "3", nome: "Lyra", classe: "Oráculo", pronto: false },
];

export type Carta = {
  numeral: string;
  nome: string;
  simbolo: string;
  beneficio: string;
  malefício: string;
};

export const baralho: Carta[] = [
  { numeral: "XVIII", nome: "A Lua", simbolo: "☾", beneficio: "+2 Espírito; enxerga caminhos ocultos", malefício: "-1 Intelecto; visões confusas à noite" },
  { numeral: "XVI", nome: "A Torre", simbolo: "⚡", beneficio: "+3 Força em confrontos", malefício: "Uma escolha aleatória será bloqueada" },
  { numeral: "XVII", nome: "A Estrela", simbolo: "✶", beneficio: "Cura total ao fim da etapa", malefício: "-1 Carisma; brilho atrai inimigos" },
  { numeral: "XIII", nome: "A Morte", simbolo: "☠", beneficio: "Renasce uma vez nesta etapa", malefício: "-2 Agilidade" },
  { numeral: "I", nome: "O Mago", simbolo: "✦", beneficio: "+2 Intelecto; revela 1 consequência", malefício: "Perde 1 item aleatório" },
  { numeral: "X", nome: "A Roda da Fortuna", simbolo: "☸", beneficio: "Rola novamente 1 escolha falha", malefício: "Atributos variam ±1 a cada rodada" },
];

export function sortearCartas(n = 3): Carta[] {
  return [...baralho].sort(() => Math.random() - 0.5).slice(0, n);
}
