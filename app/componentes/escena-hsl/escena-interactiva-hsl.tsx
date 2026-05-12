"use client";

import { useEffect, useState } from "react";

import estilos from "./escena-interactiva-hsl.module.css";
import { ControlesHsl } from "./controles-hsl";
import { CuboPlano, PiramidePlana } from "./objetos-2d";
import {
  generarTonoAleatorio,
  luminosidadPredeterminada,
  saturacionPredeterminada,
} from "../../utilidades/color-hsl";

const tonoInicialCubo = 212;
const tonoInicialPiramide = 35;

export function EscenaInteractivaHsl() {
  const [tonoCubo, setTonoCubo] = useState(tonoInicialCubo);
  const [tonoPiramide, setTonoPiramide] = useState(tonoInicialPiramide);

  useEffect(() => {
    const intervalo = window.setInterval(() => {
      setTonoPiramide(generarTonoAleatorio());
    }, 300);

    return () => {
      window.clearInterval(intervalo);
    };
  }, []);

  function actualizarTonoCubo(valor: number) {
    setTonoCubo(valor);
  }

  return (
    <main className={estilos.pagina}>
      <section className={estilos.contenedor}>
        <div className={estilos.rejillaPrincipal}>
          <aside className={estilos.panelControl}>
            <ControlesHsl
              alCambiarTono={actualizarTonoCubo}
              luminosidad={luminosidadPredeterminada}
              saturacion={saturacionPredeterminada}
              tonoBase={tonoCubo}
            />
          </aside>

          <section className={estilos.panelObjetos}>
            <CuboPlano
              luminosidad={luminosidadPredeterminada}
              saturacion={saturacionPredeterminada}
              tonoBase={tonoCubo}
            />
            <PiramidePlana
              luminosidad={luminosidadPredeterminada}
              saturacion={saturacionPredeterminada}
              tonoBase={tonoPiramide}
            />
          </section>
        </div>
      </section>
    </main>
  );
}