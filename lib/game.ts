import { CATEGORIAS, DEFAULT_CATEGORIAS } from "./words";

export type Config = {
  jugadores: string[];
  impostores: number;
  categorias: string[];
  pistas: boolean;
  duracionMin: number;
};

export type Ronda = {
  palabra: string;
  pistas: [string, string];
  categoriaId: string;
  categoriaNombre: string;
  categoriaEmoji: string;
  impostores: number[];
  empieza: number;
};

export const CONFIG_DEFAULT: Config = {
  jugadores: ["Jugador 1", "Jugador 2", "Jugador 3", "Jugador 4"],
  impostores: 1,
  categorias: DEFAULT_CATEGORIAS,
  pistas: true,
  duracionMin: 5,
};

export const MIN_JUGADORES = 3;
export const MAX_JUGADORES = 16;

export function maxImpostores(cantJugadores: number) {
  return Math.max(1, Math.floor((cantJugadores - 1) / 2));
}

function elegir<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function mezclar<T>(arr: T[]): T[] {
  const copia = [...arr];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function crearRonda(config: Config, palabraAnterior?: string): Ronda {
  const activas = CATEGORIAS.filter((c) => config.categorias.includes(c.id));
  const pool = activas.length ? activas : CATEGORIAS;
  const cat = elegir(pool);

  let entrada = elegir(cat.palabras);
  if (palabraAnterior && cat.palabras.length > 1) {
    let intentos = 0;
    while (entrada.palabra === palabraAnterior && intentos < 10) {
      entrada = elegir(cat.palabras);
      intentos++;
    }
  }

  const total = config.jugadores.length;
  const cantImpostores = Math.min(
    Math.max(1, config.impostores),
    maxImpostores(total)
  );
  const impostores = mezclar(
    Array.from({ length: total }, (_, i) => i)
  ).slice(0, cantImpostores);

  return {
    palabra: entrada.palabra,
    pistas: entrada.pistas,
    categoriaId: cat.id,
    categoriaNombre: cat.nombre,
    categoriaEmoji: cat.emoji,
    impostores: impostores.sort((a, b) => a - b),
    empieza: Math.floor(Math.random() * total),
  };
}

const STORAGE_KEY = "el-impostor:config";

export function guardarConfig(config: Config) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    /* modo incógnito o storage bloqueado */
  }
}

export function leerConfig(): Config {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return CONFIG_DEFAULT;
    const parsed = JSON.parse(raw) as Partial<Config>;
    const jugadores =
      Array.isArray(parsed.jugadores) && parsed.jugadores.length >= MIN_JUGADORES
        ? parsed.jugadores.slice(0, MAX_JUGADORES).map(String)
        : CONFIG_DEFAULT.jugadores;
    const categorias =
      Array.isArray(parsed.categorias) && parsed.categorias.length
        ? parsed.categorias.filter((id) =>
            CATEGORIAS.some((c) => c.id === id)
          )
        : CONFIG_DEFAULT.categorias;
    return {
      jugadores,
      impostores: Math.min(
        Math.max(1, Number(parsed.impostores) || 1),
        maxImpostores(jugadores.length)
      ),
      categorias: categorias.length ? categorias : CONFIG_DEFAULT.categorias,
      pistas:
        typeof parsed.pistas === "boolean"
          ? parsed.pistas
          : CONFIG_DEFAULT.pistas,
      duracionMin:
        typeof parsed.duracionMin === "number"
          ? parsed.duracionMin
          : CONFIG_DEFAULT.duracionMin,
    };
  } catch {
    return CONFIG_DEFAULT;
  }
}
