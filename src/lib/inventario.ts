import { useSyncExternalStore } from "react";
import type { Carta } from "./game";

export type CartaAtiva = { carta: Carta; alvo: string; etapa: number };
export type Objeto = { nome: string; icone: string; descricao: string; dono: string };

export function objetosDoDono(objetos: Objeto[], dono: string) {
  return objetos.filter((objeto) => objeto.dono === dono);
}

export function substituirCarta(estado: Estado, cartaAtiva: CartaAtiva): Estado {
  return { ...estado, cartaAtiva };
}

type Estado = { cartaAtiva: CartaAtiva | null; objetos: Objeto[] };

let estado: Estado = {
  cartaAtiva: null,
  objetos: [
    { nome: "Lanterna de bronze", icone: "🏮", descricao: "Encontrada à beira da estrada, ainda morna.", dono: "grupo" },
    { nome: "Carta sem remetente", icone: "✉", descricao: "Selada com cera negra. Ninguém ousou abrir.", dono: "1" },
  ],
};
const ouvintes = new Set<() => void>();
const emitir = () => ouvintes.forEach((o) => o());

/** A nova carta substitui a anterior. */
export function definirCartaAtiva(c: CartaAtiva) {
  estado = substituirCarta(estado, c);
  emitir();
}

export function adicionarObjeto(o: Objeto) {
  estado = { ...estado, objetos: [...estado.objetos, o] };
  emitir();
}

export function useInventario() {
  return useSyncExternalStore(
    (cb) => (ouvintes.add(cb), () => ouvintes.delete(cb)),
    () => estado,
    () => estado,
  );
}
