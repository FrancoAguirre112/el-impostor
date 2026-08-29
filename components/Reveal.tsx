"use client";

import { useCallback, useRef, useState } from "react";
import { Config, Ronda } from "@/lib/game";

type Props = {
  config: Config;
  ronda: Ronda;
  indice: number;
  onSiguiente: () => void;
};

export default function Reveal({ config, ronda, indice, onSiguiente }: Props) {
  const nombre = config.jugadores[indice];
  const esImpostor = ronda.impostores.includes(indice);

  const [armado, setArmado] = useState(false);
  const [revelado, setRevelado] = useState(false);
  const [arrastre, setArrastre] = useState(0);
  const [arrastrando, setArrastrando] = useState(false);

  const zonaRef = useRef<HTMLDivElement>(null);
  const inicioY = useRef(0);

  const alto = () => zonaRef.current?.offsetHeight ?? 400;

  const onDown = useCallback((e: React.PointerEvent) => {
    if (revelado) return;
    inicioY.current = e.clientY;
    setArrastrando(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* algunos navegadores lo rechazan; el drag sigue funcionando */
    }
  }, [revelado]);

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      if (!arrastrando || revelado) return;
      const delta = Math.max(0, inicioY.current - e.clientY);
      setArrastre(Math.min(delta, alto()));
    },
    [arrastrando, revelado]
  );

  const onUp = useCallback(() => {
    if (!arrastrando) return;
    setArrastrando(false);
    if (arrastre > alto() * 0.45) {
      setRevelado(true);
      setArrastre(alto());
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(esImpostor ? [30, 60, 30] : 25);
      }
    } else {
      setArrastre(0);
    }
  }, [arrastrando, arrastre, esImpostor]);

  function pasarAlSiguiente() {
    setRevelado(false);
    setArrastre(0);
    setArmado(false);
    onSiguiente();
  }

  const progreso = Math.min(1, arrastre / (alto() * 0.45 || 1));

  if (!armado) {
    return (
      <div className="safe mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-8 px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-tenue">
          Jugador {indice + 1} de {config.jugadores.length}
        </p>
        <div className="aparecer">
          <p className="text-lg text-tenue">Pasale el celu a</p>
          <h2 className="mt-1 break-words text-5xl font-black text-violeta-claro">
            {nombre}
          </h2>
        </div>
        <p className="max-w-xs text-sm text-tenue">
          Que nadie más mire la pantalla. Cuando lo tengas en la mano, tocá abajo.
        </p>
        <button
          onClick={() => setArmado(true)}
          className="w-full rounded-2xl bg-violeta-claro py-5 text-xl font-black text-[#1a0f2e] active:scale-[0.98]"
        >
          Soy {nombre}
        </button>
      </div>
    );
  }

  return (
    <div className="safe mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pb-6 pt-4">
      <p className="mb-3 text-center text-sm font-semibold text-tenue">
        {nombre}
      </p>

      <div
        ref={zonaRef}
        className="relative flex-1 overflow-hidden rounded-[2rem] ring-1 ring-white/10"
      >
        {/* Capa secreta */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center ${
            esImpostor
              ? "bg-gradient-to-b from-[#3a0d1c] to-[#1a0710]"
              : "bg-gradient-to-b from-[#2a1450] to-[#140b26]"
          }`}
        >
          {esImpostor ? (
            <>
              <span className="text-6xl">🕵️</span>
              <h3 className="text-4xl font-black text-peligro">SOS EL IMPOSTOR</h3>
              <p className="text-sm text-tenue">
                No tenés la palabra. Chamuyá, escuchá y no te mandes ninguna.
              </p>
              {config.pistas && (
                <div className="mt-2 w-full max-w-xs rounded-2xl bg-black/30 p-4 ring-1 ring-white/10">
                  <p className="text-xs font-bold uppercase tracking-widest text-tenue">
                    Tus pistas
                  </p>
                  <p className="mt-2 text-sm font-semibold">
                    {ronda.categoriaEmoji} {ronda.categoriaNombre}
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    {ronda.pistas.map((pista, n) => (
                      <p
                        key={n}
                        className="rounded-xl bg-white/10 px-3 py-2 text-base font-bold"
                      >
                        {pista}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-tenue">
                {ronda.categoriaEmoji} {ronda.categoriaNombre}
              </p>
              <h3 className="break-words text-4xl font-black leading-tight text-violeta-suave">
                {ronda.palabra}
              </h3>
              <p className="text-sm text-tenue">
                Dá pistas sin cantarla. Hay {ronda.impostores.length}{" "}
                {ronda.impostores.length === 1 ? "impostor" : "impostores"} en la mesa.
              </p>
            </>
          )}
        </div>

        {/* Tapa deslizable */}
        <div
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          style={{
            transform: `translateY(-${arrastre}px)`,
            opacity: revelado ? 0 : 1,
            transition: arrastrando
              ? "none"
              : "transform 0.28s cubic-bezier(.2,.8,.3,1), opacity 0.2s linear",
            touchAction: "none",
          }}
          className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-gradient-to-b from-[#221238] to-[#0f0a1c] px-6 text-center"
        >
          <span className="text-6xl">🔒</span>
          <p className="text-2xl font-black">Deslizá para arriba</p>
          <p className="max-w-[16rem] text-sm text-tenue">
            Mantené el dedo apoyado y subí. Si soltás antes, se vuelve a tapar.
          </p>
          <div
            className="flecha mt-4 text-4xl"
            style={{ opacity: 1 - progreso * 0.8 }}
          >
            ⬆️
          </div>
          <div className="absolute bottom-6 left-6 right-6 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-violeta-claro"
              style={{ width: `${progreso * 100}%` }}
            />
          </div>
        </div>
      </div>

      <button
        onClick={pasarAlSiguiente}
        disabled={!revelado}
        className="mt-4 rounded-2xl bg-violeta-claro py-5 text-lg font-black text-[#1a0f2e] transition active:scale-[0.98] disabled:bg-white/10 disabled:text-tenue"
      >
        {revelado
          ? indice + 1 === config.jugadores.length
            ? "Ya lo vi, arrancamos"
            : "Ya lo vi, pasar el celu"
          : "Primero revelá tu carta"}
      </button>
    </div>
  );
}
