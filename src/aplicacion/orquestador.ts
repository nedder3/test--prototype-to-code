import { DIAS_DE_ENVIO, ZONA_HORARIA } from "../config";
import { conciliar } from "../dominio/conciliador";
import { armarAvisos, armarInforme, type Informe } from "../dominio/informe";
import { leerOperaciones } from "../dominio/lector";
import type { Alerta } from "../dominio/tipos";
import type { Buzon, Planilla, Registro, Reloj } from "../puertos";

export interface Dependencias {
  buzon: Buzon;
  planilla: Planilla;
  registro: Registro;
  reloj: Reloj;
  /** Casillas de los vendedores. Se le envía a cada una por separado. */
  vendedores: string[];
  /** Casilla de quien recibe los avisos para revisar a mano. */
  responsable: string;
}

export interface ResultadoCorrida {
  enviado: boolean;
  /** Vendedores a los que no se pudo enviar. */
  fallidos: string[];
  /** Explicación en lenguaje claro si algo falló y no se pudo seguir. */
  error?: string;
}

const MENSAJES = {
  fallaLectura: "No se pudo leer el buzón, la planilla o el registro de operaciones.",
  fallaGuardado: "No se pudo guardar el descuento en la planilla. No se registró ni se envió nada.",
  fallaRegistro: "No se pudo registrar qué operaciones se descontaron.",
  descuentoDeshecho: "Por eso se deshizo el descuento en la planilla y no se envió el informe.",
  noSePudoDeshacer: "La planilla quedó con el descuento y no se pudo deshacer. Hay que revisar a mano las operaciones:"
};

const NUMERO_DE_DIA: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

/** Día de la semana en hora de Argentina (0 = domingo). */
function diaDeLaSemana(fecha: Date): number {
  const corto = new Intl.DateTimeFormat("en-US", { timeZone: ZONA_HORARIA, weekday: "short" }).format(fecha);
  return NUMERO_DE_DIA[corto] ?? -1;
}

/** Hace la operación y, si falla, la repite una sola vez. */
async function conReintento<T>(accion: () => Promise<T>): Promise<T> {
  try {
    return await accion();
  } catch {
    return accion();
  }
}

/**
 * Corrida completa: si hoy toca, lee mails, descuenta, arma el informe y lo envía a cada vendedor.
 * Si algo falla antes de descontar, no se descuenta ni se envía nada.
 */
export async function ejecutar(deps: Dependencias): Promise<ResultadoCorrida> {
  const ahora = deps.reloj.ahora();
  if (!DIAS_DE_ENVIO.includes(diaDeLaSemana(ahora))) {
    return { enviado: false, fallidos: [] };
  }

  let datos;
  try {
    datos = await conReintento(async () => ({
      mails: await deps.buzon.leerMails(),
      planilla: await deps.planilla.leer(),
      procesadas: await deps.registro.operacionesProcesadas()
    }));
  } catch (causa) {
    return { enviado: false, fallidos: [], error: `${MENSAJES.fallaLectura} (${(causa as Error).message})` };
  }

  const lectura = leerOperaciones(datos.mails);
  const conciliacion = conciliar(lectura.operaciones, datos.planilla, datos.procesadas);
  const alertas: Alerta[] = [...lectura.alertas, ...conciliacion.alertas];

  try {
    await deps.planilla.guardar(conciliacion.existencias);
  } catch (causa) {
    return { enviado: false, fallidos: [], error: `${MENSAJES.fallaGuardado} (${(causa as Error).message})` };
  }

  if (conciliacion.aplicadas.length > 0) {
    try {
      await deps.registro.registrar(conciliacion.aplicadas);
    } catch (causa) {
      const detalle = (causa as Error).message;
      try {
        await deps.planilla.guardar(datos.planilla);
        return { enviado: false, fallidos: [], error: `${MENSAJES.fallaRegistro} ${MENSAJES.descuentoDeshecho} (${detalle})` };
      } catch {
        const numeros = conciliacion.aplicadas.join(", ");
        return { enviado: false, fallidos: [], error: `${MENSAJES.fallaRegistro} ${MENSAJES.noSePudoDeshacer} ${numeros} (${detalle})` };
      }
    }
  }

  const informe = armarInforme(conciliacion.existencias, ahora);
  const fallidos: string[] = [];
  const enviarA = async (destinatario: string, contenido: Informe): Promise<boolean> => {
    try {
      await conReintento(() => deps.buzon.enviarInforme(destinatario, contenido));
      return true;
    } catch {
      fallidos.push(destinatario);
      return false;
    }
  };

  let recibieron = 0;
  for (const vendedor of deps.vendedores) {
    if (await enviarA(vendedor, informe)) recibieron += 1;
  }
  if (alertas.length > 0) await enviarA(deps.responsable, armarAvisos(alertas, ahora));
  return { enviado: recibieron > 0 || deps.vendedores.length === 0, fallidos };
}
