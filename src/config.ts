/** Valores del negocio. Nada de esto va fijo dentro de las reglas. */
export const PALABRA_ASUNTO = "stock";
export const ETIQUETA_OPERACION = "Operación";
export const DIAS_DE_ENVIO = [1, 3, 5]; // lunes, miércoles y viernes
export const HORA_DE_ENVIO = 8;
export const ZONA_HORARIA = "America/Argentina/Buenos_Aires";

export const MOTIVOS = {
  sinNumero: "El mail no trae el número de operación.",
  sinLineas: "El mail no trae ninguna línea de producto.",
  lineaInvalida: "Hay una línea que no tiene el formato «código: cantidad» con una cantidad entera mayor a cero.",
  cantidadSuperaExistencia: "La cantidad pedida supera la existencia.",
  productoInexistente: "El producto no figura en la planilla."
} as const;
