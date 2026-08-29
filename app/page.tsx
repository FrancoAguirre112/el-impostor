"use client";

import { useEffect, useState } from "react";
import Setup from "@/components/Setup";
import Reveal from "@/components/Reveal";
import Play from "@/components/Play";
import Votacion from "@/components/Votacion";
import Resultado from "@/components/Resultado";
import {
  Config,
  CONFIG_DEFAULT,
  Ronda,
  crearRonda,
  guardarConfig,
  leerConfig,
} from "@/lib/game";

type Pantalla = "setup" | "reveal" | "play" | "votacion" | "resultado";

export default function Home() {
  const [config, setConfig] = useState<Config>(CONFIG_DEFAULT);
  const [listo, setListo] = useState(false);
  const [pantalla, setPantalla] = useState<Pantalla>("setup");
  const [ronda, setRonda] = useState<Ronda | null>(null);
  const [indice, setIndice] = useState(0);
  const [acusados, setAcusados] = useState<number[]>([]);

  useEffect(() => {
    setConfig(leerConfig());
    setListo(true);
  }, []);

  useEffect(() => {
    if (listo) guardarConfig(config);
  }, [config, listo]);

  function arrancar() {
    const limpio: Config = {
      ...config,
      jugadores: config.jugadores.map((j, i) => j.trim() || `Jugador ${i + 1}`),
    };
    setConfig(limpio);
    setRonda(crearRonda(limpio, ronda?.palabra));
    setIndice(0);
    setAcusados([]);
    setPantalla("reveal");
  }

  function siguienteJugador() {
    if (indice + 1 >= config.jugadores.length) {
      setPantalla("play");
    } else {
      setIndice(indice + 1);
    }
  }

  if (!listo) {
    return <div className="min-h-dvh" />;
  }

  if (pantalla === "setup" || !ronda) {
    return <Setup config={config} setConfig={setConfig} onJugar={arrancar} />;
  }

  if (pantalla === "reveal") {
    return (
      <Reveal
        key={indice}
        config={config}
        ronda={ronda}
        indice={indice}
        onSiguiente={siguienteJugador}
      />
    );
  }

  if (pantalla === "play") {
    return (
      <Play
        config={config}
        ronda={ronda}
        onVotar={() => setPantalla("votacion")}
      />
    );
  }

  if (pantalla === "votacion") {
    return (
      <Votacion
        config={config}
        ronda={ronda}
        onRevelar={(elegidos) => {
          setAcusados(elegidos);
          setPantalla("resultado");
        }}
      />
    );
  }

  return (
    <Resultado
      config={config}
      ronda={ronda}
      acusados={acusados}
      onOtraRonda={arrancar}
      onConfigurar={() => setPantalla("setup")}
    />
  );
}
