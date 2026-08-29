"use client";

import { useEffect, useRef, useState } from "react";
import { Config, Ronda } from "@/lib/game";

type Props = {
  config: Config;
  ronda: Ronda;
  onVotar: () => void;
};

function formato(seg: number) {
  const m = Math.floor(seg / 60);
  const s = seg % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function Play({ config, ronda, onVotar }: Props) {
  const conReloj = config.duracionMin > 0;
  const [restante, setRestante] = useState(config.duracionMin * 60);
  const [corriendo, setCorriendo] = useState(true);
  const sonoRef = useRef(false);

  useEffect(() => {
    if (!conReloj || !corriendo) return;
    const id = setInterval(() => {
      setRestante((r) => (r > 0 ? r - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [conReloj, corriendo]);

  useEffect(() => {
    if (conReloj && restante === 0 && !sonoRef.current) {
      sonoRef.current = true;
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate([120, 80, 120, 80, 240]);
      }
    }
  }, [conReloj, restante]);

  const terminado = conReloj && restante === 0;

  return (
    <div className="safe mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-8 px-6 text-center">
      <div className="aparecer">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-tenue">
          Arranca
        </p>
        <h2 className="mt-2 break-words text-5xl font-black text-violeta-claro">
          {config.jugadores[ronda.empieza]}
        </h2>
        <p className="mt-3 max-w-xs text-sm text-tenue">
          Cada uno dice una palabra relacionada, sin cantar la posta. Después
          discutan y voten.
        </p>
      </div>

      {conReloj ? (
        <div className="flex flex-col items-center gap-3">
          <div
            className={`text-7xl font-black tabular-nums ${
              terminado ? "text-peligro" : ""
            }`}
          >
            {formato(restante)}
          </div>
          <button
            onClick={() => setCorriendo((c) => !c)}
            disabled={terminado}
            className="rounded-full bg-white/10 px-6 py-2 text-sm font-bold ring-1 ring-white/10 disabled:opacity-30"
          >
            {corriendo ? "Pausa" : "Seguir"}
          </button>
        </div>
      ) : (
        <div className="text-6xl">🗣️</div>
      )}

      <div className="w-full rounded-3xl bg-white/5 p-4 text-left ring-1 ring-white/10">
        <p className="text-xs font-bold uppercase tracking-widest text-tenue">
          En la mesa
        </p>
        <p className="mt-2 text-sm">
          {config.jugadores.length} jugadores &middot;{" "}
          {ronda.impostores.length}{" "}
          {ronda.impostores.length === 1 ? "impostor" : "impostores"} &middot;{" "}
          {ronda.categoriaEmoji} {ronda.categoriaNombre}
        </p>
      </div>

      <button
        onClick={onVotar}
        className="w-full rounded-2xl bg-violeta-claro py-5 text-xl font-black text-[#1a0f2e] active:scale-[0.98]"
      >
        A votar
      </button>
    </div>
  );
}
