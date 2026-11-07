import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GameShell } from "@/components/GameShell";
import { ATRIBUTOS, PONTOS_ATRIBUTO, type Atributo } from "@/lib/game";

export const Route = createFileRoute("/personagem")({
  head: () => ({
    meta: [
      { title: "Criar personagem — Arcana" },
      { name: "description", content: "Escolha nome, classe e distribua os atributos do seu personagem." },
      { property: "og:title", content: "Criar personagem — Arcana" },
      { property: "og:description", content: "Personalize seu herói antes da campanha." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Personagem,
});

const CLASSES = ["Andarilha", "Ladino", "Oráculo", "Guardião", "Bardo"];

function Personagem() {
  const [nome, setNome] = useState("");
  const [classe, setClasse] = useState(CLASSES[0]);
  const [attrs, setAttrs] = useState<Record<Atributo, number>>(
    Object.fromEntries(ATRIBUTOS.map((a) => [a, 1])) as Record<Atributo, number>,
  );
  const usados = Object.values(attrs).reduce((s, v) => s + v, 0);
  const restantes = PONTOS_ATRIBUTO - usados;
  const mudar = (a: Atributo, d: number) =>
    setAttrs((p) => {
      const v = p[a] + d;
      if (v < 1 || v > 6 || (d > 0 && restantes <= 0)) return p;
      return { ...p, [a]: v };
    });

  return (
    <GameShell>
      <h2 className="text-center text-4xl">Quem é você?</h2>
      <div className="mx-auto mt-8 grid w-full max-w-4xl gap-6 md:grid-cols-2">
        <div className="panel space-y-5 p-6">
          <div>
            <label className="text-sm text-muted-foreground">Nome</label>
            <Input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex.: Selene" maxLength={20} className="mt-1 font-serif text-lg" />
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Classe</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {CLASSES.map((c) => (
                <Button key={c} size="sm" variant={c === classe ? "default" : "secondary"} onClick={() => setClasse(c)}>{c}</Button>
              ))}
            </div>
          </div>
          <div className="tarot flex aspect-[3/4] items-center justify-center">
            <div className="text-center">
              <p className="font-display text-5xl text-primary">{(nome || "?").charAt(0).toUpperCase()}</p>
              <p className="mt-3 font-serif text-2xl">{nome || "Sem nome"}</p>
              <p className="text-sm text-muted-foreground">{classe}</p>
            </div>
          </div>
        </div>
        <div className="panel p-6">
          <div className="flex items-baseline justify-between">
            <h3 className="text-xl">Atributos</h3>
            <span className="text-sm">Pontos restantes: <b className="text-primary">{restantes}</b></span>
          </div>
          <ul className="mt-6 space-y-5">
            {ATRIBUTOS.map((a) => (
              <li key={a}>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-lg">{a}</span>
                  <div className="flex items-center gap-2">
                    <Button size="icon" variant="secondary" onClick={() => mudar(a, -1)}>−</Button>
                    <span className="w-6 text-center font-display text-primary">{attrs[a]}</span>
                    <Button size="icon" variant="secondary" onClick={() => mudar(a, 1)}>+</Button>
                  </div>
                </div>
                <div className="mt-2 flex gap-1">
                  {Array.from({ length: 6 }, (_, i) => <span key={i} className={`h-1.5 flex-1 rounded ${i < attrs[a] ? "bg-primary" : "bg-muted"}`} />)}
                </div>
              </li>
            ))}
          </ul>
          <Button asChild size="lg" disabled={!nome} className="glow mt-8 w-full font-display tracking-widest">
            <Link to="/sala/$codigo" params={{ codigo: "ARCAN" }}>Estou pronto</Link>
          </Button>
        </div>
      </div>
    </GameShell>
  );
}
