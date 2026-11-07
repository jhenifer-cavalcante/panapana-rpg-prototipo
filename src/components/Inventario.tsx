import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Backpack } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useInventario, objetosDoDono, type Objeto } from "@/lib/inventario";
import { jogadoresMock } from "@/lib/game";

function Objetos({ objetos }: { objetos: Objeto[] }) {
  return objetos.length === 0 ? <p className="mt-2 text-xs text-muted-foreground">Nenhum objeto encontrado.</p> : (
    <ul className="mt-2 space-y-2">
      {objetos.map((o) => <li key={o.nome} className="flex gap-3 rounded-md border bg-muted/50 p-3"><span aria-hidden="true" className="text-2xl">{o.icone}</span><div className="min-w-0"><p className="font-serif text-base">{o.nome}</p><p className="text-xs text-muted-foreground">{o.descricao}</p></div></li>)}
    </ul>
  );
}

export function Inventario() {
  const [aberto, setAberto] = useState(false);
  useEffect(() => { setAberto(window.matchMedia("(min-width: 1024px)").matches); }, []);
  const { cartaAtiva, objetos } = useInventario();
  const alvo = cartaAtiva?.alvo === "grupo" ? "Todo o grupo" : jogadoresMock.find((j) => j.id === cartaAtiva?.alvo)?.nome;

  return (
    <aside className="fixed right-0 top-20 z-30 flex max-h-[calc(100dvh-5rem)] items-start lg:sticky lg:top-4 lg:shrink-0">
      <Button size="icon" variant="secondary" className="shrink-0 rounded-r-none" onClick={() => setAberto(!aberto)} aria-label={aberto ? "Fechar inventário" : "Abrir inventário"} aria-expanded={aberto} aria-controls="inventario" title={aberto ? "Fechar inventário" : "Abrir inventário"}>
        {aberto ? <ChevronRight /> : <><ChevronLeft className="size-3" /><Backpack className="size-4" /></>}
      </Button>
      {aberto && <div id="inventario" className="max-h-[calc(100dvh-5rem)] w-72 max-w-[calc(100vw-3rem)] overflow-y-auto border-l bg-popover p-5">
        <h3 className="text-lg text-primary">Inventário</h3>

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

        <section className="mt-6 border-t pt-4">
          <h4 className="font-display text-sm text-primary">Itens do grupo</h4>
          <Objetos objetos={objetosDoDono(objetos, "grupo")} />
        </section>
        <section className="mt-6 border-t pt-4">
          <h4 className="font-display text-sm text-primary">Itens individuais</h4>
          {jogadoresMock.map((j) => <div key={j.id} className="mt-4"><p className="text-sm font-semibold">{j.nome}</p><Objetos objetos={objetosDoDono(objetos, j.id)} /></div>)}
        </section>
      </div>}
    </aside>
  );
}
