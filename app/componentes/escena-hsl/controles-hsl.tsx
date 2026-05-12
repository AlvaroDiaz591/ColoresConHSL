import type { CSSProperties } from "react";

import estilos from "./escena-interactiva-hsl.module.css";
import {
  crearColorDesdeTono,
  obtenerTonoComplementario,
  obtenerTriadas,
} from "../../utilidades/color-hsl";

type PropiedadesControlesHsl = {
  tonoBase: number;
  saturacion: number;
  luminosidad: number;
  alCambiarTono: (valor: number) => void;
};

function construirFondoTono() {
  return "linear-gradient(90deg, hsl(0 80% 55%), hsl(60 80% 55%), hsl(120 80% 55%), hsl(180 80% 55%), hsl(240 80% 55%), hsl(300 80% 55%), hsl(360 80% 55%))";
}

export function ControlesHsl({
  tonoBase,
  saturacion,
  luminosidad,
  alCambiarTono,
}: PropiedadesControlesHsl) {
  const tonoComplementario = obtenerTonoComplementario(tonoBase);
  const { triadaUno, triadaDos } = obtenerTriadas(tonoBase);
  const colorBase = crearColorDesdeTono(tonoBase, saturacion, luminosidad);

  return (
    <div className={estilos.herramientaContraste}>
      <div className={estilos.encabezadoControl}>
        <h2>Control del cubo</h2>
      </div>

      <div className={estilos.cajaPrevia}>
        <div
          aria-hidden="true"
          className={estilos.muestraColor}
          style={{ background: colorBase }}
        />

        <div className={estilos.textoPrevia}>
          <p className={estilos.tituloFormula}>Base</p>
          <strong className={estilos.formulaDestacada}>{colorBase}</strong>
        </div>
      </div>

      <label className={estilos.filaControl} htmlFor="tono-base">
        <div className={estilos.encabezadoFila}>
          <span>Tono base (h)</span>
          <strong>{tonoBase}deg</strong>
        </div>

        <input
          className={estilos.deslizable}
          id="tono-base"
          max={359}
          min={0}
          onChange={(evento) => {
            alCambiarTono(Number(evento.currentTarget.value));
          }}
          step={1}
          style={{ "--fondo-deslizable": construirFondoTono() } as CSSProperties}
          type="range"
          value={tonoBase}
        />
      </label>

      <div className={estilos.listaOperadores}>
        <div className={estilos.itemOperador}>
          <strong>Base (h)</strong>
          <span>hsl({tonoBase} {saturacion}% {luminosidad}%)</span>
        </div>
        <div className={estilos.itemOperador}>
          <strong>Complementario (h + 180°)</strong>
          <span>hsl({tonoComplementario} {saturacion}% {luminosidad}%)</span>
        </div>
        <div className={estilos.itemOperador}>
          <strong>Triadas (h + 120° y h + 240°)</strong>
          <span>
            hsl({triadaUno} {saturacion}% {luminosidad}%) y hsl({triadaDos} {saturacion}% {luminosidad}%)
          </span>
        </div>
      </div>
    </div>
  );
}