import { ZONA_HORARIA } from "../config";
import type { Alerta, Existencia } from "./tipos";

export interface Informe {
  asunto: string;
  /** Texto plano: nunca HTML. */
  cuerpo: string;
}

const TEXTOS = {
  asunto: "Existencia de productos al",
  sinProductos: "No hay productos cargados en la planilla.",
  sinExistencia: "sin existencia",
  tituloAlertas: "Para revisar",
  sinAlertas: "Nada para revisar.",
  tituloStock: "Existencia al día"
};

function formatearFecha(fecha: Date): string {
  return new Intl.DateTimeFormat("es-AR", {
    timeZone: ZONA_HORARIA,
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(fecha);
}

function renglonDeProducto(fila: Existencia): string {
  const detalle = fila.existencia > 0 ? String(fila.existencia) : `0 (${TEXTOS.sinExistencia})`;
  return `${fila.codigo} - ${fila.producto}: ${detalle}`;
}

/** Arma el mail del informe: existencia vigente por producto y las alertas por revisar. */
export function armarInforme(planilla: Existencia[], alertas: Alerta[], fecha: Date): Informe {
  const dia = formatearFecha(fecha);
  const productos = [...planilla].sort((a, b) => a.codigo.localeCompare(b.codigo));
  const bloqueStock = productos.length ? productos.map(renglonDeProducto) : [TEXTOS.sinProductos];
  const bloqueAlertas = alertas.length
    ? alertas.map((a) => `- ${a.referencia}: ${a.motivo}`)
    : [TEXTOS.sinAlertas];

  const cuerpo = [
    `${TEXTOS.tituloStock} ${dia}`,
    "",
    ...bloqueStock,
    "",
    TEXTOS.tituloAlertas,
    ...bloqueAlertas
  ].join("\n");

  return { asunto: `${TEXTOS.asunto} ${dia}`, cuerpo };
}
