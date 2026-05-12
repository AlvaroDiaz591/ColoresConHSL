export type ColorHsl = {
  tono: number;
  saturacion: number;
  luminosidad: number;
};

export const saturacionPredeterminada = 80;
export const luminosidadPredeterminada = 55;

function limitarValor(valor: number, minimo: number, maximo: number) {
  return Math.min(maximo, Math.max(minimo, Math.round(valor)));
}

export function normalizarTono(tono: number) {
  return ((Math.round(tono) % 360) + 360) % 360;
}

export function normalizarColorHsl(color: ColorHsl): ColorHsl {
  return {
    tono: limitarValor(color.tono, 0, 360),
    saturacion: limitarValor(color.saturacion, 0, 100),
    luminosidad: limitarValor(color.luminosidad, 0, 100),
  };
}

export function construirColorHsl(color: ColorHsl) {
  const colorNormalizado = normalizarColorHsl(color);

  return `hsl(${colorNormalizado.tono} ${colorNormalizado.saturacion}% ${colorNormalizado.luminosidad}%)`;
}

export function crearColorDesdeTono(
  tono: number,
  saturacion = saturacionPredeterminada,
  luminosidad = luminosidadPredeterminada,
) {
  return construirColorHsl({
    tono: normalizarTono(tono),
    saturacion,
    luminosidad,
  });
}

export function obtenerTonoComplementario(tonoBase: number) {
  return normalizarTono(tonoBase + 180);
}

export function obtenerTriadas(tonoBase: number) {
  return {
    triadaUno: normalizarTono(tonoBase + 120),
    triadaDos: normalizarTono(tonoBase + 240),
  };
}

export function generarTonoAleatorio() {
  return Math.floor(Math.random() * 360);
}