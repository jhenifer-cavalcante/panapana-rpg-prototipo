import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useInventario } from "@/lib/inventario";
import { jogadoresMock } from "@/lib/game";

export function Inventario() {
  const [aberto, setAberto] = useState(true);
  const { cartaAtiva, objetos } = useInventario();
  const alvo = cartaAtiva?.alvo === "grupo" ? "Todo o grupo" : jogadoresMock.find((j) => j.id === cartaAtiva?.alvo)?.nome;

  return (
    <aside className={`absolute right-0 top-0 z-20 flex h-full transition-transform duration-300 ${aberto ? "translate-x-0" : "translate-x-72"}`}>
      <Button size="sm" variant="secondary" className="mt-24 rounded-r-none font-display" onClick={() => setAberto(!aberto)} aria-label="Inventário">
        {aberto ? "›" : "‹ Inventário"}
      </Button>
      <div className="panel h-full w-72 overflow-y-auto rounded-none border-y-0 border-r-0 p-5">
        <h3 className="text-lg text-primary">Inventário do grupo</h3>

        <section className="mt-5">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Carta ativa</p>
          {cartaAtiva ? (
            <div className="tarot mt-2 p-4 text-center">
              <span className="font-display text-xs text-primary">{cartaAtiva.carta.numeral}</span>
              <p className="text-4xl text-primary">{cartaAtiva.carta.simbolo}</p>
              <p className="font-display">{cartaAtiva.carta.nome}</p>
              <p className="mt-1 text-xs text-muted-foreground">Etapa {cartaAtiva.etapa} · {alvo}</p>
              <p className="mt-3 text-xs text-blessing">✚ {cartaAtiva.carta.beneficio}</p>
              <p className="text-xs text-destructive">✖ {cartaAtiva.carta.malefício}</p>
            </div>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">Nenhuma carta ativa.</p>
          )}
          <p className="mt-2 text-xs italic text-muted-foreground">Será substituída na próxima tiragem.</p>
        </section>

        <section className="mt-6">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Objetos encontrados</p>
          <ul className="mt-2 space-y-2">
            {objetos.map((o) => (
              <li key={o.nome} className="flex gap-3 rounded-md border bg-muted/50 p-3">
                <span className="text-2xl">{o.icone}</span>
                <div>
                  <p className="font-serif text-base">{o.nome}</p>
                  <p className="text-xs text-muted-foreground">{o.descricao}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs italic text-muted-foreground">Objetos fazem parte da história e não dão vantagens.</p>
        </section>
      </div>
    </aside>
  );
}
