import { ETIQUETA_OPERACION, MOTIVOS, PALABRA_ASUNTO } from "../config";
import type { Alerta, LineaOperacion, Mail, Operacion, ResultadoLectura } from "./tipos";

const PATRON_NUMERO = new RegExp(String.raw`^${ETIQUETA_OPERACION}\s*:\s*(\S+)\s*$`, "i");
const PATRON_LINEA = /^([^:\s]+)\s*:\s*(\d+)\s*$/;

type Lectura = { operacion: Operacion } | { motivo: string };

function leerCuerpo(cuerpo: string): Lectura {
  const renglones = cuerpo.split(/\r?\n/).map((r) => r.trim()).filter(Boolean);
  const numeros = renglones.map((r) => PATRON_NUMERO.exec(r)?.[1]).filter((n): n is string => Boolean(n));
  const numero = numeros[0];
  if (!numero) return { motivo: MOTIVOS.sinNumero };
  if (numeros.length > 1) return { motivo: MOTIVOS.variasOperaciones };

  const lineas: LineaOperacion[] = [];
  for (const renglon of renglones) {
    if (PATRON_NUMERO.test(renglon)) continue;
    const m = PATRON_LINEA.exec(renglon);
    const cantidad = m ? Number(m[2]) : 0;
    if (!m || !m[1] || cantidad <= 0) return { motivo: MOTIVOS.lineaInvalida };
    lineas.push({ codigo: m[1], cantidad });
  }
  if (lineas.length === 0) return { motivo: MOTIVOS.sinLineas };
  return { operacion: { numero, lineas } };
}

/** Devuelve las operaciones entendibles y una alerta por cada mail que no se entiende. */
export function leerOperaciones(mails: Mail[]): ResultadoLectura {
  const operaciones: Operacion[] = [];
  const alertas: Alerta[] = [];
  for (const mail of mails) {
    if (!mail.asunto.toLowerCase().includes(PALABRA_ASUNTO)) continue;
    const lectura = leerCuerpo(mail.cuerpo);
    if ("operacion" in lectura) operaciones.push(lectura.operacion);
    else alertas.push({ referencia: mail.id, motivo: lectura.motivo });
  }
  return { operaciones, alertas };
}
