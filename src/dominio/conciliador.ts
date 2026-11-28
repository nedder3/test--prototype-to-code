import { MOTIVOS } from "../config";
import type { Alerta, Existencia, Operacion, ResultadoConciliacion } from "./tipos";

/** Suma las cantidades por código dentro de una operación (el mismo producto puede venir repetido). */
function totalesPorCodigo(operacion: Operacion): Map<string, number> {
  const totales = new Map<string, number>();
  for (const { codigo, cantidad } of operacion.lineas) {
    totales.set(codigo, (totales.get(codigo) ?? 0) + cantidad);
  }
  return totales;
}

/** Devuelve el motivo por el que la operación no se puede descontar, o null si se puede. */
function motivoDeRechazo(
  totales: Map<string, number>,
  saldo: Map<string, number>,
  invalidos: Set<string>
): string | null {
  for (const [codigo, cantidad] of totales) {
    if (invalidos.has(codigo)) return MOTIVOS.existenciaInvalida;
    const disponible = saldo.get(codigo);
    if (disponible === undefined) return MOTIVOS.productoInexistente;
    if (cantidad > disponible) return MOTIVOS.cantidadSuperaExistencia;
  }
  return null;
}

/**
 * Descuenta cada operación una sola vez y en bloque: si una línea no se puede,
 * no se descuenta ninguna de esa operación y queda una alerta.
 * Costo: proporcional a la suma de operaciones, líneas y productos (índice por código).
 */
export function conciliar(
  operaciones: Operacion[],
  planilla: Existencia[],
  yaProcesadas: string[]
): ResultadoConciliacion {
  const esValida = (fila: Existencia) => Number.isFinite(fila.existencia) && fila.existencia >= 0;
  const invalidos = new Set(planilla.filter((fila) => !esValida(fila)).map((fila) => fila.codigo));
  const saldo = new Map(planilla.filter(esValida).map((fila) => [fila.codigo, fila.existencia]));
  const vistas = new Set(yaProcesadas);
  const aplicadas: string[] = [];
  const alertas: Alerta[] = [...invalidos].map((codigo) => ({ referencia: codigo, motivo: MOTIVOS.existenciaInvalida }));

  for (const operacion of operaciones) {
    if (vistas.has(operacion.numero)) continue;
    const totales = totalesPorCodigo(operacion);
    const motivo = motivoDeRechazo(totales, saldo, invalidos);
    if (motivo) {
      alertas.push({ referencia: operacion.numero, motivo });
      continue;
    }
    for (const [codigo, cantidad] of totales) saldo.set(codigo, (saldo.get(codigo) ?? 0) - cantidad);
    vistas.add(operacion.numero);
    aplicadas.push(operacion.numero);
  }

  // Las filas inválidas se devuelven tal cual: nunca se corrigen a ciegas.
  const existencias = planilla.map((fila) => (esValida(fila) ? { ...fila, existencia: saldo.get(fila.codigo) ?? fila.existencia } : { ...fila }));
  return { existencias, aplicadas, alertas };
}
