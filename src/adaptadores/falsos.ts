import type { Informe } from "../dominio/informe";
import type { Existencia, Mail } from "../dominio/tipos";
import type { Buzon, Planilla, Registro, Reloj } from "../puertos";

/** Adaptadores en memoria para las pruebas. Los datos son siempre inventados. */
export class FalsoBuzon implements Buzon {
  enviados: { destinatario: string; informe: Informe }[] = [];
  fallarEnvioA = new Set<string>();
  lecturas = 0;

  constructor(private readonly mails: Mail[] = []) {}

  async leerMails(): Promise<Mail[]> {
    this.lecturas += 1;
    return this.mails;
  }

  async enviarInforme(destinatario: string, informe: Informe): Promise<void> {
    if (this.fallarEnvioA.has(destinatario)) throw new Error(`No se pudo enviar a ${destinatario}`);
    this.enviados.push({ destinatario, informe });
  }
}

export class FalsaPlanilla implements Planilla {
  /** Cantidad de lecturas que van a fallar antes de funcionar. */
  fallarLecturas = 0;

  constructor(public filas: Existencia[] = []) {}

  async leer(): Promise<Existencia[]> {
    if (this.fallarLecturas > 0) {
      this.fallarLecturas -= 1;
      throw new Error("La planilla no responde");
    }
    return this.filas.map((fila) => ({ ...fila }));
  }

  async guardar(existencias: Existencia[]): Promise<void> {
    this.filas = existencias.map((fila) => ({ ...fila }));
  }
}

export class FalsoRegistro implements Registro {
  numeros: string[] = [];

  async operacionesProcesadas(): Promise<string[]> {
    return [...this.numeros];
  }

  async registrar(numeros: string[]): Promise<void> {
    this.numeros.push(...numeros);
  }
}

export class FalsoReloj implements Reloj {
  constructor(private momento: Date) {}

  ahora(): Date {
    return this.momento;
  }
}
