"use client";

import { useState } from "react";
import { Config, Ronda } from "@/lib/game";

type Props = {
  config: Config;
  ronda: Ronda;
  onRevelar: (acusados: number[]) => void;
};

export default function Votacion({ config, ronda, onRevelar }: Props) {
  const cupo = ronda.impostores.length;
  const [acusados, setAcusados] = useState<number[]>([]);

  function toggle(i: number) {
    setAcusados((prev) => {
      if (prev.includes(i)) return prev.filter((x) => x !== i);
      if (prev.length >= cupo) return [...prev.slice(1), i];
      return [...prev, i];
    });
  }

  return (
    <div className="safe mx-auto flex min-h-dvh w-full max-w-md flex-col gap-6 px-5 pb-8 pt-8">
      <header className="text-center">
        <h2 className="text-4xl font-black">¿Quién es el chanta?</h2>
        <p className="mt-2 text-sm text-tenue">
          Marquen {cupo === 1 ? "a un jugador" : `a ${cupo} jugadores`} entre
          todos y revelen.
        </p>
      </header>

      <ul className="flex flex-1 flex-col gap-2">
        {config.jugadores.map((nombre, i) => {
          const marcado = acusados.includes(i);
          return (
            <li key={i}>
              <button
                onClick={() => toggle(i)}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-4 text-left text-lg font-bold ring-1 transition ${
                  marcado
                    ? "bg-violeta text-white ring-violeta-claro"
                    : "bg-white/5 ring-white/10"
                }`}
              >
                <span className="break-words">{nombre}</span>
                <span className="text-xl">{marcado ? "☑️" : "⬜"}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-col gap-2">
        <button
          onClick={() => onRevelar(acusados)}
          disabled={acusados.length !== cupo}
          className="rounded-2xl bg-violeta-claro py-5 text-xl font-black text-[#1a0f2e] active:scale-[0.98] disabled:bg-white/10 disabled:text-tenue"
        >
          {acusados.length === cupo
            ? "Revelar"
            : `Falta marcar ${cupo - acusados.length}`}
        </button>
        <button
          onClick={() => onRevelar([])}
          className="py-2 text-sm font-semibold text-tenue underline underline-offset-4"
        >
          Revelar sin votar
        </button>
      </div>
    </div>
  );
}
