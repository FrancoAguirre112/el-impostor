"use client";

import { CATEGORIAS, DEFAULT_CATEGORIAS } from "@/lib/words";
import {
  Config,
  MAX_JUGADORES,
  MIN_JUGADORES,
  maxImpostores,
} from "@/lib/game";

type Props = {
  config: Config;
  setConfig: (c: Config) => void;
  onJugar: () => void;
};

const DURACIONES = [
  { valor: 3, label: "3 min" },
  { valor: 5, label: "5 min" },
  { valor: 8, label: "8 min" },
  { valor: 0, label: "Sin reloj" },
];

export default function Setup({ config, setConfig, onJugar }: Props) {
  const tope = maxImpostores(config.jugadores.length);

  function setJugador(i: number, nombre: string) {
    const jugadores = [...config.jugadores];
    jugadores[i] = nombre;
    setConfig({ ...config, jugadores });
  }

  function agregarJugador() {
    if (config.jugadores.length >= MAX_JUGADORES) return;
    setConfig({
      ...config,
      jugadores: [...config.jugadores, `Jugador ${config.jugadores.length + 1}`],
    });
  }

  function quitarJugador(i: number) {
    if (config.jugadores.length <= MIN_JUGADORES) return;
    const jugadores = config.jugadores.filter((_, idx) => idx !== i);
    setConfig({
      ...config,
      jugadores,
      impostores: Math.min(config.impostores, maxImpostores(jugadores.length)),
    });
  }

  function toggleCategoria(id: string) {
    // Con todas prendidas, el primer toque significa "quiero jugar solo con esta".
    if (config.categorias.length === CATEGORIAS.length) {
      setConfig({ ...config, categorias: [id] });
      return;
    }
    const activa = config.categorias.includes(id);
    const categorias = activa
      ? config.categorias.filter((c) => c !== id)
      : [...config.categorias, id];
    if (!categorias.length) return;
    setConfig({ ...config, categorias });
  }

  const nombresOk = config.jugadores.every((j) => j.trim().length > 0);

  return (
    <div className="safe mx-auto flex min-h-dvh w-full max-w-md flex-col gap-7 px-5 pb-10 pt-8">
      <header className="aparecer text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-tenue">
          Un solo celu
        </p>
        <h1 className="mt-2 text-5xl font-black tracking-tight">
          El <span className="text-violeta-claro">Impostor</span>
        </h1>
        <p className="mt-2 text-sm text-tenue">
          Pasen el teléfono, deslicen para ver su palabra y descubran al chanta.
        </p>
      </header>

      <section className="rounded-3xl bg-white/5 p-4 ring-1 ring-white/10">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-widest text-tenue">
            Jugadores ({config.jugadores.length})
          </h2>
          <button
            onClick={agregarJugador}
            disabled={config.jugadores.length >= MAX_JUGADORES}
            className="rounded-full bg-violeta px-4 py-1.5 text-sm font-bold disabled:opacity-30"
          >
            + Sumar
          </button>
        </div>
        <ul className="flex flex-col gap-2">
          {config.jugadores.map((nombre, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="w-6 shrink-0 text-center text-sm font-bold text-tenue">
                {i + 1}
              </span>
              <input
                value={nombre}
                onChange={(e) => setJugador(i, e.target.value)}
                maxLength={16}
                autoComplete="off"
                className="min-w-0 flex-1 rounded-xl bg-black/30 px-3 py-2.5 text-base outline-none ring-1 ring-white/10 focus:ring-violeta-claro"
              />
              <button
                onClick={() => quitarJugador(i)}
                disabled={config.jugadores.length <= MIN_JUGADORES}
                aria-label={`Quitar a ${nombre}`}
                className="shrink-0 rounded-xl px-3 py-2.5 text-lg leading-none text-tenue ring-1 ring-white/10 disabled:opacity-25"
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl bg-white/5 p-4 ring-1 ring-white/10">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-tenue">
          Impostores
        </h2>
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() =>
              setConfig({
                ...config,
                impostores: Math.max(1, config.impostores - 1),
              })
            }
            className="h-14 w-14 rounded-2xl bg-black/30 text-2xl font-bold ring-1 ring-white/10 active:scale-95"
          >
            &minus;
          </button>
          <div className="text-center">
            <div className="text-5xl font-black text-violeta-claro">
              {Math.min(config.impostores, tope)}
            </div>
            <div className="text-xs text-tenue">
              de {config.jugadores.length} jugadores
            </div>
          </div>
          <button
            onClick={() =>
              setConfig({
                ...config,
                impostores: Math.min(tope, config.impostores + 1),
              })
            }
            disabled={config.impostores >= tope}
            className="h-14 w-14 rounded-2xl bg-black/30 text-2xl font-bold ring-1 ring-white/10 active:scale-95 disabled:opacity-30"
          >
            +
          </button>
        </div>
        {config.impostores >= tope && (
          <p className="mt-3 text-center text-xs text-tenue">
            Máximo {tope} para que no queden en mayoría.
          </p>
        )}
      </section>

      <section className="rounded-3xl bg-white/5 p-4 ring-1 ring-white/10">
        <div className="mb-1 flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-widest text-tenue">
            Categorías ({config.categorias.length} de {CATEGORIAS.length})
          </h2>
          <button
            onClick={() => setConfig({ ...config, categorias: DEFAULT_CATEGORIAS })}
            disabled={config.categorias.length === CATEGORIAS.length}
            className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold ring-1 ring-white/10 disabled:opacity-30"
          >
            Todas
          </button>
        </div>
        <p className="mb-3 text-xs text-tenue">
          Tocá una para jugar solo con esa. Después sumás o sacás las que quieras.
        </p>
        <div className="flex flex-wrap gap-2">
          {CATEGORIAS.map((c) => {
            const activa = config.categorias.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => toggleCategoria(c.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ring-1 transition ${
                  activa
                    ? "bg-violeta text-white ring-violeta-claro"
                    : "bg-black/40 text-tenue opacity-45 ring-white/5"
                }`}
              >
                {activa ? "✓ " : ""}
                {c.emoji} {c.nombre}
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-3xl bg-white/5 p-4 ring-1 ring-white/10">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-tenue">
          Ronda
        </h2>
        <div className="mb-4 flex gap-2">
          {DURACIONES.map((d) => (
            <button
              key={d.valor}
              onClick={() => setConfig({ ...config, duracionMin: d.valor })}
              className={`flex-1 rounded-xl py-2.5 text-sm font-semibold ring-1 transition ${
                config.duracionMin === d.valor
                  ? "bg-violeta text-white ring-violeta-claro"
                  : "bg-black/30 text-tenue ring-white/10"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
        <label className="flex items-center justify-between gap-3">
          <span className="text-sm">
            Darle pistas al impostor
            <span className="block text-xs text-tenue">
              Ve la categoría y dos pistas de la palabra
            </span>
          </span>
          <button
            role="switch"
            aria-checked={config.pistas}
            onClick={() =>
              setConfig({ ...config, pistas: !config.pistas })
            }
            className={`relative h-8 w-14 shrink-0 rounded-full transition ${
              config.pistas ? "bg-violeta" : "bg-black/40"
            }`}
          >
            <span
              className={`absolute top-1 h-6 w-6 rounded-full bg-white transition-all ${
                config.pistas ? "left-7" : "left-1"
              }`}
            />
          </button>
        </label>
      </section>

      <button
        onClick={onJugar}
        disabled={!nombresOk}
        className="rounded-2xl bg-violeta-claro py-5 text-xl font-black text-[#1a0f2e] shadow-lg shadow-violeta/30 active:scale-[0.98] disabled:opacity-40"
      >
        Arrancar la ronda
      </button>
    </div>
  );
}
