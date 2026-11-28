import { describe, it, expect } from "vitest";
import { leerOperaciones } from "../src/dominio/lector";
import type { Mail } from "../src/dominio/tipos";

const mail = (parte: Partial<Mail> = {}): Mail => ({
  id: "m1",
  asunto: "stock - operación finalizada",
  cuerpo: "Operación: 1234\nA-100: 3\nB-200: 5",
  ...parte
});

describe("@ESC-1 Operación finalizada", () => {
  it("Dado un mail con 'stock' en el asunto y número de operación, cuando se revisan los mails, entonces la operación queda en la lista", () => {
    const r = leerOperaciones([mail()]);
    expect(r.alertas).toEqual([]);
    expect(r.operaciones).toEqual([
      { numero: "1234", lineas: [{ codigo: "A-100", cantidad: 3 }, { codigo: "B-200", cantidad: 5 }] }
    ]);
  });

  it("Dado un asunto con 'Stock' en mayúsculas, cuando se revisan los mails, entonces también se lee", () => {
    const r = leerOperaciones([mail({ asunto: "STOCK finalizada op 1234" })]);
    expect(r.operaciones).toHaveLength(1);
  });

  it("Dado un mail sin 'stock' en el asunto, cuando se revisan los mails, entonces se ignora sin alerta", () => {
    const r = leerOperaciones([mail({ asunto: "Reunión del lunes" })]);
    expect(r).toEqual({ operaciones: [], alertas: [] });
  });
});

describe("@ESC-5 Mail que no se entiende", () => {
  it.each([
    ["sin número de operación", "A-100: 3"],
    ["sin líneas de producto", "Operación: 1234"],
    ["con cantidad que no es número", "Operación: 1234\nA-100: tres"],
    ["con cantidad cero o negativa", "Operación: 1234\nA-100: 0"],
    ["con una línea que no cumple el formato", "Operación: 1234\nA-100: 3\nme olvidé de decir algo"]
  ])("Dado un mail %s, cuando se revisan los mails, entonces no hay operación y queda una alerta", (_nombre, cuerpo) => {
    const r = leerOperaciones([mail({ id: "m9", cuerpo })]);
    expect(r.operaciones).toEqual([]);
    expect(r.alertas).toHaveLength(1);
    expect(r.alertas[0]?.referencia).toBe("m9");
    expect(r.alertas[0]?.motivo).not.toBe("");
  });

  it("Dado un mail que no se entiende y otro correcto, cuando se revisan los mails, entonces solo el correcto se procesa", () => {
    const r = leerOperaciones([mail({ id: "mala", cuerpo: "hola" }), mail({ id: "buena" })]);
    expect(r.operaciones).toHaveLength(1);
    expect(r.alertas).toHaveLength(1);
  });
});

describe("@ESC-5 Mail con varias operaciones (hallazgo H1)", () => {
  it.each([
    ["dos números distintos", "Operación: 1\nA-100: 1\nOperación: 2\nB-200: 9"],
    ["el mismo número repetido", "Operación: 1\nA-100: 1\nOperación: 1\nB-200: 2"]
  ])("Dado un mail con %s, cuando se revisan los mails, entonces no se procesa y queda una alerta", (_nombre, cuerpo) => {
    const r = leerOperaciones([mail({ id: "mv", cuerpo })]);
    expect(r.operaciones).toEqual([]);
    expect(r.alertas).toHaveLength(1);
    expect(r.alertas[0]?.referencia).toBe("mv");
    expect(r.alertas[0]?.motivo).toMatch(/más de una operación/i);
  });
});
