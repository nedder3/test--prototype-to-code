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
  asuntoAvisos: "Stock: avisos para revisar al",
  tituloAlertas: "Avisos para revisar a mano",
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

/** Arma el mail para los vendedores: solo la existencia vigente por producto, sin avisos internos. */
export function armarInforme(planilla: Existencia[], fecha: Date): Informe {
  const dia = formatearFecha(fecha);
  const productos = [...planilla].sort((a, b) => a.codigo.localeCompare(b.codigo));
  const bloqueStock = productos.length ? productos.map(renglonDeProducto) : [TEXTOS.sinProductos];
  const cuerpo = [`${TEXTOS.tituloStock} ${dia}`, "", ...bloqueStock].join("\n");
  return { asunto: `${TEXTOS.asunto} ${dia}`, cuerpo };
}

/** Arma el mail para quien administra: lo que hay que revisar a mano. Se envía solo si hay avisos. */
export function armarAvisos(alertas: Alerta[], fecha: Date): Informe {
  const dia = formatearFecha(fecha);
  const cuerpo = [
    TEXTOS.tituloAlertas,
    "",
    ...alertas.map((a) => `- ${a.referencia}: ${a.motivo}`)
  ].join("\n");
  return { asunto: `${TEXTOS.asuntoAvisos} ${dia} (${alertas.length})`, cuerpo };
}
