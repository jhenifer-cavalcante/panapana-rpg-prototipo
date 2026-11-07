import { useSyncExternalStore } from "react";
import type { Carta } from "./game";

export type CartaAtiva = { carta: Carta; alvo: string; etapa: number };
export type Objeto = { nome: string; icone: string; descricao: string };

type Estado = { cartaAtiva: CartaAtiva | null; objetos: Objeto[] };

let estado: Estado = {
  cartaAtiva: null,
  objetos: [
    { nome: "Lanterna de bronze", icone: "🏮", descricao: "Encontrada à beira da estrada, ainda morna." },
    { nome: "Carta sem remetente", icone: "✉", descricao: "Selada com cera negra. Ninguém ousou abrir." },
  ],
};
const ouvintes = new Set<() => void>();
const emitir = () => ouvintes.forEach((o) => o());

/** A nova carta substitui a anterior. */
export function definirCartaAtiva(c: CartaAtiva) {
  estado = { ...estado, cartaAtiva: c };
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
