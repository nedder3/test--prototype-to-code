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

export interface ResultadoLectura {
  operaciones: Operacion[];
  alertas: Alerta[];
}
