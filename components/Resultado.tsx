"use client";

import { Config, Ronda } from "@/lib/game";

type Props = {
  config: Config;
  ronda: Ronda;
  acusados: number[];
  onOtraRonda: () => void;
  onConfigurar: () => void;
};

export default function Resultado({
  config,
  ronda,
  acusados,
  onOtraRonda,
  onConfigurar,
}: Props) {
  const hubo = acusados.length > 0;
  const aciertos = acusados.filter((i) => ronda.impostores.includes(i));
  const ganaronLosPibes = hubo && aciertos.length === ronda.impostores.length;

  return (
    <div className="safe mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-7 px-5 py-10">
      <div className="aparecer text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-tenue">
          La palabra era
        </p>
        <h2 className="mt-2 break-words text-4xl font-black text-violeta-suave">
          {ronda.palabra}
        </h2>
        <p className="mt-1 text-sm text-tenue">
          {ronda.categoriaEmoji} {ronda.categoriaNombre}
        </p>
      </div>

      <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
        <p className="text-xs font-bold uppercase tracking-widest text-tenue">
          {ronda.impostores.length === 1 ? "El impostor era" : "Los impostores eran"}
        </p>
        <ul className="mt-3 flex flex-col gap-2">
          {ronda.impostores.map((i) => (
            <li
              key={i}
              className="flex items-center gap-3 rounded-2xl bg-peligro/15 px-4 py-3 text-xl font-black text-peligro ring-1 ring-peligro/30"
            >
              <span>🕵️</span>
              <span className="break-words">{config.jugadores[i]}</span>
            </li>
          ))}
        </ul>
      </div>

      {hubo && (
        <div
          className={`rounded-3xl p-5 text-center ring-1 ${
            ganaronLosPibes
              ? "bg-ok/10 ring-ok/40"
              : "bg-peligro/10 ring-peligro/40"
          }`}
        >
          <p className="text-2xl font-black">
            {ganaronLosPibes ? "🎉 Lo agarraron" : "😈 Zafó el impostor"}
          </p>
          <p className="mt-2 text-sm text-tenue">
            Votaron a{" "}
            {acusados.map((i) => config.jugadores[i]).join(", ")} &middot;{" "}
            {aciertos.length} de {ronda.impostores.length}{" "}
            {aciertos.length === 1 ? "acierto" : "aciertos"}.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <button
          onClick={onOtraRonda}
          className="rounded-2xl bg-violeta-claro py-5 text-xl font-black text-[#1a0f2e] active:scale-[0.98]"
        >
          Otra ronda
        </button>
        <button
          onClick={onConfigurar}
          className="rounded-2xl bg-white/5 py-4 text-base font-bold ring-1 ring-white/10"
        >
          Cambiar jugadores o config
        </button>
      </div>
    </div>
  );
}
