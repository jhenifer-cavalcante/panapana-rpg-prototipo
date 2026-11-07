import type { ReactNode } from "react";
import capa from "@/assets/capa.jpg";

export function GameShell({ children, bg = capa }: { children: ReactNode; bg?: string }) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <img src={bg} alt="" width={1600} height={912} className="absolute inset-0 h-full w-full object-cover" />
      <div className="veil absolute inset-0" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8">{children}</div>
    </div>
  );
}

export function Etapas({ rodada }: { rodada: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 20 }, (_, i) => (
        <span
          key={i}
          className={`h-1.5 flex-1 rounded-full ${i < rodada ? "bg-primary" : "bg-muted"} ${i % 5 === 4 ? "mr-2" : ""}`}
        />
      ))}
    </div>
  );
}
