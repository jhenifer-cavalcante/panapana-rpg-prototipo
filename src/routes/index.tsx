import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GameShell } from "@/components/GameShell";
import capa from "@/assets/capa.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PanaPanã — Visual Novel Multiplayer" },
      { name: "description", content: "Crie uma sala, reúna até 5 jogadores e vivam juntos uma campanha guiada por um oráculo." },
      { property: "og:title", content: "PanaPanã — Visual Novel Multiplayer" },
      { property: "og:description", content: "Campanha de 20 rodadas guiada por cartas de tarot." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Math.random().toString(36).slice(2, 7).toUpperCase()
function Index() {
  const navigate = useNavigate();
  const [codigo, setCodigo] = useState("");
  const criar = () => navigate({ to: "/sala/$codigo", params: { codigo:"ARCAN"} });

  return (
    <GameShell bg={capa}>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="font-serif text-xl italic text-muted-foreground">Uma história escrita pelas suas escolhas</p>
        <h1 className="text-gold mt-2 text-6xl font-bold md:text-8xl">PANAPANÃ</h1>
        <p className="mt-4 max-w-md text-muted-foreground">Até 5 jogadores · 4 etapas · 20 rodadas · Seu destino nas cartas</p>
        <div className="panel mt-10 w-full max-w-sm space-y-4 p-6">
          <Button size="lg" className="glow w-full font-display tracking-widest" onClick={criar}>Criar sala</Button>
          <div className="flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />ou<span className="h-px flex-1 bg-border" /></div>
          <form
            className="flex gap-2"
            onSubmit={(e) => { e.preventDefault(); if (codigo) navigate({ to: "/sala/$codigo", params: { codigo: codigo.toUpperCase() } }); }}
          >
            <Input placeholder="Código da sala" value={codigo} onChange={(e) => setCodigo(e.target.value)} className="uppercase" />
            <Button variant="secondary" type="submit">Entrar</Button>
          </form>
        </div>
      </div>
    </GameShell>
  );
}
