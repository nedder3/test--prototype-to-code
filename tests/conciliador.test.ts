import { describe, it, expect } from "vitest";
import { conciliar } from "../src/dominio/conciliador";
import type { Existencia, Operacion } from "../src/dominio/tipos";

const planilla = (): Existencia[] => [
  { codigo: "A-100", producto: "Producto de prueba A", existencia: 10 },
  { codigo: "B-200", producto: "Producto de prueba B", existencia: 4 }
];

const operacion = (numero: string, ...lineas: [string, number][]): Operacion => ({
  numero,
  lineas: lineas.map(([codigo, cantidad]) => ({ codigo, cantidad }))
});

const existenciaDe = (filas: Existencia[], codigo: string) => filas.find((f) => f.codigo === codigo)?.existencia;

describe("@ESC-2 Operación sin finalizar", () => {
  it("Dado que no hay operaciones finalizadas, cuando se actualiza el stock, entonces no se descuenta nada", () => {
    const r = conciliar([], planilla(), []);
    expect(r.existencias).toEqual(planilla());
    expect(r.aplicadas).toEqual([]);
    expect(r.alertas).toEqual([]);
  });

  it("Dado una operación finalizada, cuando se actualiza el stock, entonces solo se descuenta esa y no se modifica la planilla original", () => {
    const original = planilla();
    const r = conciliar([operacion("1", ["A-100", 3])], original, []);
    expect(existenciaDe(r.existencias, "A-100")).toBe(7);
    expect(existenciaDe(r.existencias, "B-200")).toBe(4);
    expect(r.aplicadas).toEqual(["1"]);
    expect(original).toEqual(planilla());
  });
});

describe("@ESC-6 Cantidad mayor que la existencia", () => {
  it("Dado una operación que pide más de lo que hay, cuando se actualiza el stock, entonces no se descuenta nada y queda una alerta", () => {
    const r = conciliar([operacion("2", ["B-200", 5])], planilla(), []);
    expect(r.existencias).toEqual(planilla());
    expect(r.aplicadas).toEqual([]);
    expect(r.alertas).toHaveLength(1);
    expect(r.alertas[0]?.referencia).toBe("2");
  });

  it("Dado una operación con una línea que alcanza y otra que no, cuando se actualiza el stock, entonces no se descuenta ninguna línea", () => {
    const r = conciliar([operacion("3", ["A-100", 1], ["B-200", 99])], planilla(), []);
    expect(r.existencias).toEqual(planilla());
    expect(r.alertas).toHaveLength(1);
  });

  it("Dado una operación con el mismo producto repetido, cuando se suma supera la existencia, entonces no se descuenta", () => {
    const r = conciliar([operacion("4", ["B-200", 3], ["B-200", 3])], planilla(), []);
    expect(r.existencias).toEqual(planilla());
    expect(r.alertas).toHaveLength(1);
  });

  it("Dado dos operaciones que juntas superan la existencia, cuando se actualiza el stock, entonces la segunda no se descuenta", () => {
    const r = conciliar([operacion("5", ["B-200", 3]), operacion("6", ["B-200", 3])], planilla(), []);
    expect(existenciaDe(r.existencias, "B-200")).toBe(1);
    expect(r.aplicadas).toEqual(["5"]);
    expect(r.alertas.map((a) => a.referencia)).toEqual(["6"]);
  });

  it("Dado una operación que pide justo toda la existencia, cuando se actualiza el stock, entonces queda en cero", () => {
    const r = conciliar([operacion("7", ["B-200", 4])], planilla(), []);
    expect(existenciaDe(r.existencias, "B-200")).toBe(0);
    expect(r.alertas).toEqual([]);
  });
});

describe("@ESC-7 Producto que no figura en la planilla", () => {
  it("Dado una operación con un código inexistente, cuando se actualiza el stock, entonces no se descuenta nada y queda una alerta", () => {
    const r = conciliar([operacion("8", ["A-100", 1], ["Z-999", 1])], planilla(), []);
    expect(r.existencias).toEqual(planilla());
    expect(r.aplicadas).toEqual([]);
    expect(r.alertas).toHaveLength(1);
    expect(r.alertas[0]?.referencia).toBe("8");
  });
});

describe("@ESC-8 Misma operación en dos mails", () => {
  it("Dado una operación ya descontada antes, cuando llega otra vez, entonces no se vuelve a descontar", () => {
    const r = conciliar([operacion("1", ["A-100", 3])], planilla(), ["1"]);
    expect(r.existencias).toEqual(planilla());
    expect(r.aplicadas).toEqual([]);
  });

  it("Dado el mismo número dos veces en la misma corrida, cuando se actualiza el stock, entonces se descuenta una sola vez", () => {
    const r = conciliar([operacion("9", ["A-100", 2]), operacion("9", ["A-100", 2])], planilla(), []);
    expect(existenciaDe(r.existencias, "A-100")).toBe(8);
    expect(r.aplicadas).toEqual(["9"]);
  });
});

describe("@ESC-6 Existencia inválida en la planilla (hallazgo H2)", () => {
  const conFilaRota = (existencia: number): Existencia[] => [
    { codigo: "A-100", producto: "Producto de prueba A", existencia: 10 },
    { codigo: "C-300", producto: "Producto de prueba C", existencia }
  ];

  it.each([
    ["no numérica", Number.NaN],
    ["negativa", -2],
    ["infinita", Number.POSITIVE_INFINITY]
  ])("Dado un producto con existencia %s, cuando una operación lo pide, entonces no se descuenta nada y queda una alerta", (_nombre, valor) => {
    const r = conciliar([operacion("20", ["A-100", 1], ["C-300", 1])], conFilaRota(valor), []);
    expect(existenciaDe(r.existencias, "A-100")).toBe(10);
    expect(r.aplicadas).toEqual([]);
    expect(r.alertas.some((a) => a.referencia === "20" && /no es un número válido/i.test(a.motivo))).toBe(true);
  });

  it("Dado un producto con existencia inválida que nadie pide, cuando se actualiza el stock, entonces igual se avisa la fila para revisar", () => {
    const r = conciliar([operacion("21", ["A-100", 1])], conFilaRota(Number.NaN), []);
    expect(existenciaDe(r.existencias, "A-100")).toBe(9);
    expect(r.alertas.some((a) => a.referencia === "C-300")).toBe(true);
  });

  it("Dado una fila con existencia inválida, cuando se actualiza el stock, entonces la fila queda sin tocar", () => {
    const r = conciliar([], conFilaRota(Number.NaN), []);
    expect(Number.isNaN(existenciaDe(r.existencias, "C-300"))).toBe(true);
  });
});
