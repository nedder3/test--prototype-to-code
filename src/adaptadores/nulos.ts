import type { Informe } from "../dominio/informe";
import type { Existencia, Mail } from "../dominio/tipos";
import type { Buzon, Planilla, Registro, Reloj } from "../puertos";

/** Adaptadores que no hacen nada: sirven para armar el sistema sin tocar ningún conector. */
export class NuloBuzon implements Buzon {
  async leerMails(): Promise<Mail[]> {
    return [];
  }
  async enviarInforme(_destinatario: string, _informe: Informe): Promise<void> {}
}

export class NulaPlanilla implements Planilla {
  async leer(): Promise<Existencia[]> {
    return [];
  }
  async guardar(_existencias: Existencia[]): Promise<void> {}
}

export class NuloRegistro implements Registro {
  async operacionesProcesadas(): Promise<string[]> {
    return [];
  }
  async registrar(_numeros: string[]): Promise<void> {}
}

export class NuloReloj implements Reloj {
  constructor(private momento: Date = new Date(0)) {}
  ahora(): Date {
    return this.momento;
  }
}
