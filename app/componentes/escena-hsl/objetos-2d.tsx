import type { CSSProperties } from "react";

import estilos from "./escena-interactiva-hsl.module.css";
import {
  crearColorDesdeTono,
  obtenerTonoComplementario,
  obtenerTriadas,
} from "../../utilidades/color-hsl";

type PropiedadesObjeto = {
  tonoBase: number;
  saturacion: number;
  luminosidad: number;
};

function construirEstiloCubo(
  tonoBase: number,
  saturacion: number,
  luminosidad: number,
) {
  const tonoComplementario = obtenerTonoComplementario(tonoBase);

  return {
    "--color-base": crearColorDesdeTono(tonoBase, saturacion, luminosidad),
    "--color-acento": crearColorDesdeTono(
      tonoComplementario,
      saturacion,
      luminosidad,
    ),
  } as CSSProperties;
}

function construirEstiloPiramide(
  tonoBase: number,
  saturacion: number,
  luminosidad: number,
) {
  const { triadaUno, triadaDos } = obtenerTriadas(tonoBase);

  return {
    "--color-base": crearColorDesdeTono(tonoBase, saturacion, luminosidad),
    "--color-triada-uno": crearColorDesdeTono(
      triadaUno,
      saturacion,
      luminosidad,
    ),
    "--color-triada-dos": crearColorDesdeTono(
      triadaDos,
      saturacion,
      luminosidad,
    ),
  } as CSSProperties;
}

type PropiedadesFilaFormula = {
  etiqueta: string;
  formula: string;
  color: string;
};

function FilaFormula({ etiqueta, formula, color }: PropiedadesFilaFormula) {
  return (
    <div className={estilos.filaFormula}>
      <span aria-hidden="true" className={estilos.muestraFormula} style={{ background: color }} />
      <div>
        <p className={estilos.etiquetaFormula}>{etiqueta}</p>
        <p className={estilos.formula}>{formula}</p>
      </div>
    </div>
  );
}

export function CuboPlano({
  tonoBase,
  saturacion,
  luminosidad,
}: PropiedadesObjeto) {
  const tonoComplementario = obtenerTonoComplementario(tonoBase);
  const colorBase = crearColorDesdeTono(tonoBase, saturacion, luminosidad);
  const colorComplementario = crearColorDesdeTono(
    tonoComplementario,
    saturacion,
    luminosidad,
  );

  return (
    <article className={estilos.tarjetaObjeto}>
      <header className={estilos.cabeceraObjeto}>
        <h3>Cuadrado</h3>
        <p>Base y complementario.</p>
      </header>

      <div className={estilos.escenarioFigura}>
        <div
          aria-label="Cubo 2D con color configurable"
          className={estilos.cubo}
          role="img"
          style={construirEstiloCubo(tonoBase, saturacion, luminosidad)}
        />
      </div>

      <div className={estilos.listaFormulas}>
        <FilaFormula
          color={colorBase}
          etiqueta="Base (h)"
          formula={colorBase}
        />
        <FilaFormula
          color={colorComplementario}
          etiqueta="Complementario (h + 180°)"
          formula={colorComplementario}
        />
      </div>
    </article>
  );
}

export function PiramidePlana({
  tonoBase,
  saturacion,
  luminosidad,
}: PropiedadesObjeto) {
  const { triadaUno, triadaDos } = obtenerTriadas(tonoBase);
  const colorBase = crearColorDesdeTono(tonoBase, saturacion, luminosidad);
  const colorTriadaUno = crearColorDesdeTono(
    triadaUno,
    saturacion,
    luminosidad,
  );
  const colorTriadaDos = crearColorDesdeTono(
    triadaDos,
    saturacion,
    luminosidad,
  );

  return (
    <article aria-live="polite" className={estilos.tarjetaObjeto}>
      <header className={estilos.cabeceraObjeto}>
        <h3>Triangulo</h3>
        <p>Triadas aleatorias cada 0.30 s.</p>
      </header>

      <div className={estilos.escenarioFigura}>
        <div
          aria-label="Piramide 2D con color aleatorio"
          className={estilos.piramide}
          role="img"
          style={construirEstiloPiramide(tonoBase, saturacion, luminosidad)}
        />
      </div>

      <div className={estilos.listaFormulas}>
        <FilaFormula color={colorBase} etiqueta="Base (h)" formula={colorBase} />
        <FilaFormula
          color={colorTriadaUno}
          etiqueta="Triada 1 (h + 120°)"
          formula={colorTriadaUno}
        />
        <FilaFormula
          color={colorTriadaDos}
          etiqueta="Triada 2 (h + 240°)"
          formula={colorTriadaDos}
        />
      </div>
    </article>
  );
}