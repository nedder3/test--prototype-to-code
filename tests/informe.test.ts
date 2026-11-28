import { describe, it, expect } from "vitest";
import { armarInforme } from "../src/dominio/informe";
import type { Existencia } from "../src/dominio/tipos";

// 30/11/2026 08:00 en Argentina (UTC-3)
const lunes8am = new Date(Date.UTC(2026, 10, 30, 11, 0, 0));

const planilla: Existencia[] = [
  { codigo: "B-200", producto: "Producto de prueba B", existencia: 0 },
  { codigo: "A-100", producto: "Producto de prueba A", existencia: 7 }
];

describe("@ESC-3 Informe con datos al día", () => {
  it("Dado que la planilla tiene los descuentos aplicados, cuando se arma el informe, entonces muestra la existencia vigente de cada producto", () => {
    const { cuerpo } = armarInforme(planilla, [], lunes8am);
    expect(cuerpo).toContain("A-100");
    expect(cuerpo).toContain("Producto de prueba A");
    expect(cuerpo).toMatch(/A-100.*7/);
    expect(cuerpo).toMatch(/B-200.*0/);
  });

  it("Dado una planilla desordenada, cuando se arma el informe, entonces los productos salen ordenados por código", () => {
    const { cuerpo } = armarInforme(planilla, [], lunes8am);
    expect(cuerpo.indexOf("A-100")).toBeLessThan(cuerpo.indexOf("B-200"));
  });

  it("Dado la fecha de envío, cuando se arma el informe, entonces el asunto lleva el día en formato argentino", () => {
    const { asunto } = armarInforme(planilla, [], lunes8am);
    expect(asunto).toContain("30/11/2026");
  });

  it("Dado un producto sin existencia, cuando se arma el informe, entonces se avisa con texto y no solo con el número", () => {
    const { cuerpo } = armarInforme(planilla, [], lunes8am);
    expect(cuerpo).toMatch(/B-200.*sin existencia/i);
  });

  it("Dado una planilla vacía, cuando se arma el informe, entonces avisa que no hay productos cargados", () => {
    const { cuerpo } = armarInforme([], [], lunes8am);
    expect(cuerpo).toMatch(/no hay productos/i);
  });
});

describe("@ESC-5 y @ESC-6 Alertas dentro del informe", () => {
  it("Dado alertas pendientes, cuando se arma el informe, entonces se listan con su referencia y motivo", () => {
    const { cuerpo } = armarInforme(planilla, [{ referencia: "m9", motivo: "El mail no trae el número de operación." }], lunes8am);
    expect(cuerpo).toContain("m9");
    expect(cuerpo).toContain("El mail no trae el número de operación.");
  });

  it("Dado que no hay alertas, cuando se arma el informe, entonces dice que no hay nada para revisar", () => {
    const { cuerpo } = armarInforme(planilla, [], lunes8am);
    expect(cuerpo).toMatch(/nada para revisar/i);
  });
});
