/** Un mail tal como lo entrega el puerto Buzón. */
export interface Mail {
  id: string;
  asunto: string;
  cuerpo: string;
}

export interface LineaOperacion {
  codigo: string;
  cantidad: number;
}

/** Operación finalizada informada por comercial. */
export interface Operacion {
  numero: string;
  lineas: LineaOperacion[];
}

/** Algo que la persona tiene que revisar. Se muestra en el informe. */
export interface Alerta {
  referencia: string;
  motivo: string;
}

/** Una fila de la planilla: código, producto y existencia. */
export interface Existencia {
  codigo: string;
  producto: string;
  existencia: number;
}

export interface ResultadoConciliacion {
  existencias: Existencia[];
  /** Números de operación descontados en esta corrida. */
  aplicadas: string[];
  alertas: Alerta[];
}

export interface ResultadoLectura {
  operaciones: Operacion[];
  alertas: Alerta[];
}
