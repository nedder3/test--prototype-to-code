import type { Informe } from "./dominio/informe";
import type { Existencia, Mail } from "./dominio/tipos";

/**
 * Puertos: lo que el sistema necesita del mundo exterior.
 * En producción los atiende la tarea de Claude con los conectores de Gmail y Google Sheets.
 * En las pruebas se usan los adaptadores falsos; los nulos no hacen nada.
 */
export interface Buzon {
  leerMails(): Promise<Mail[]>;
  enviarInforme(destinatario: string, informe: Informe): Promise<void>;
}

export interface Planilla {
  leer(): Promise<Existencia[]>;
  guardar(existencias: Existencia[]): Promise<void>;
}

/** Recuerda los números de operación que ya se descontaron. */
export interface Registro {
  operacionesProcesadas(): Promise<string[]>;
  registrar(numeros: string[]): Promise<void>;
}

export interface Reloj {
  ahora(): Date;
}
