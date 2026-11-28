import { describe, it, expect } from "vitest";
import { ejecutar } from "../src/aplicacion/orquestador";
import { FalsoBuzon, FalsoRegistro, FalsoReloj, FalsaPlanilla } from "../src/adaptadores/falsos";
import { NuloBuzon, NuloRegistro, NuloReloj, NulaPlanilla } from "../src/adaptadores/nulos";
import type { Existencia, Mail } from "../src/dominio/tipos";

const VENDEDORES = ["vendedor1@ejemplo.test", "vendedor2@ejemplo.test"];
const RESPONSABLE = "responsable@ejemplo.test";

// Hora de Argentina = UTC-3. 30/11/2026 es lunes.
const enArgentina = (dia: number, hora = 8, mes = 10) => new Date(Date.UTC(2026, mes, dia, hora + 3, 0, 0));
const LUNES = enArgentina(30);
const MIERCOLES = enArgentina(2, 8, 11);
const VIERNES = enArgentina(4, 8, 11);

const planilla = (): Existencia[] => [
  { codigo: "A-100", producto: "Producto de prueba A", existencia: 10 },
  { codigo: "B-200", producto: "Producto de prueba B", existencia: 4 }
];

const mailFinalizada = (id: string, operacion: string, lineas = "A-100: 3"): Mail => ({
  id,
  asunto: "stock - operación finalizada",
  cuerpo: `Operación: ${operacion}\n${lineas}`
});

function armar(opciones: { ahora?: Date; mails?: Mail[]; filas?: Existencia[]; registro?: FalsoRegistro } = {}) {
  const buzon = new FalsoBuzon(opciones.mails ?? []);
  const hoja = new FalsaPlanilla(opciones.filas ?? planilla());
  const registro = opciones.registro ?? new FalsoRegistro();
  const reloj = new FalsoReloj(opciones.ahora ?? LUNES);
  return { buzon, hoja, registro, reloj, deps: { buzon, planilla: hoja, registro, reloj, vendedores: VENDEDORES, responsable: RESPONSABLE } };
}

describe("@ESC-4 Envío programado", () => {
  it.each([
    ["lunes", LUNES],
    ["miércoles", MIERCOLES],
    ["viernes", VIERNES]
  ])("Dado que es %s y son las 8 am, cuando el sistema dispara el proceso, entonces cada vendedor recibe el mail con la existencia al día", async (_dia, ahora) => {
    const { buzon, deps } = armar({ ahora, mails: [mailFinalizada("m1", "1234")] });
    const r = await ejecutar(deps);
    expect(r.enviado).toBe(true);
    expect(buzon.enviados.map((e) => e.destinatario)).toEqual(VENDEDORES);
    expect(buzon.enviados[0]?.informe.cuerpo).toMatch(/A-100.*7/);
  });

  it("Dado que un vendedor no puede recibir el mail, cuando se envía el informe, entonces los demás lo reciben igual y se informa quién falló", async () => {
    const { buzon, deps } = armar({ mails: [] });
    buzon.fallarEnvioA.add("vendedor1@ejemplo.test");
    const r = await ejecutar(deps);
    expect(buzon.enviados.map((e) => e.destinatario)).toEqual(["vendedor2@ejemplo.test"]);
    expect(r.fallidos).toEqual(["vendedor1@ejemplo.test"]);
  });

  it("Dado que son las 23:00 del lunes en Argentina (ya martes en UTC), cuando se dispara el proceso, entonces cuenta como lunes", async () => {
    const { deps } = armar({ ahora: new Date(Date.UTC(2026, 11, 1, 2, 0, 0)) });
    const r = await ejecutar(deps);
    expect(r.enviado).toBe(true);
  });
});

describe("@ESC-9 Día sin envío", () => {
  it.each([
    ["martes", enArgentina(1, 8, 11)],
    ["jueves", enArgentina(3, 8, 11)],
    ["sábado", enArgentina(5, 8, 11)],
    ["domingo", enArgentina(6, 8, 11)]
  ])("Dado que es %s, cuando llegan las 8 am, entonces no se envía, no se lee el buzón y no se descuenta nada", async (_dia, ahora) => {
    const { buzon, hoja, deps } = armar({ ahora, mails: [mailFinalizada("m1", "1234")] });
    const r = await ejecutar(deps);
    expect(r.enviado).toBe(false);
    expect(buzon.enviados).toEqual([]);
    expect(buzon.lecturas).toBe(0);
    expect(hoja.filas).toEqual(planilla());
  });
});

describe("@ESC-2 Operación sin finalizar, de punta a punta", () => {
  it("Dado un mail de una operación en curso (sin 'stock' en el asunto), cuando corre el proceso, entonces no se descuenta nada", async () => {
    const enCurso: Mail = { id: "m2", asunto: "Operación en curso", cuerpo: "Operación: 55\nA-100: 9" };
    const { hoja, deps } = armar({ mails: [enCurso] });
    await ejecutar(deps);
    expect(hoja.filas).toEqual(planilla());
  });
});

describe("@ESC-1 y @ESC-8 Operación finalizada que llega dos veces", () => {
  it("Dado el mismo número de operación en dos corridas, cuando corre el proceso, entonces se descuenta una sola vez", async () => {
    const registro = new FalsoRegistro();
    const primera = armar({ ahora: LUNES, mails: [mailFinalizada("m1", "1234")], registro });
    await ejecutar(primera.deps);
    expect(primera.hoja.filas[0]?.existencia).toBe(7);

    const segunda = armar({ ahora: MIERCOLES, mails: [mailFinalizada("m7", "1234")], filas: primera.hoja.filas, registro });
    await ejecutar(segunda.deps);
    expect(segunda.hoja.filas[0]?.existencia).toBe(7);
  });

  it("Dado una operación con producto inexistente, cuando corre el proceso, entonces el responsable recibe el aviso", async () => {
    const { buzon, hoja, deps } = armar({ mails: [mailFinalizada("m3", "77", "Z-999: 1")] });
    await ejecutar(deps);
    expect(hoja.filas).toEqual(planilla());
    const aviso = buzon.enviados.find((e) => e.destinatario === RESPONSABLE);
    expect(aviso?.informe.cuerpo).toContain("77");
  });
});

describe("Fallas de los conectores", () => {
  it("Dado que la planilla falla una vez al leer, cuando corre el proceso, entonces reintenta y sigue", async () => {
    const { hoja, deps } = armar({ mails: [mailFinalizada("m1", "1234")] });
    hoja.fallarLecturas = 1;
    const r = await ejecutar(deps);
    expect(r.error).toBeUndefined();
    expect(hoja.filas[0]?.existencia).toBe(7);
  });

  it("Dado que la planilla falla dos veces, cuando corre el proceso, entonces no se descuenta, no se envía y se explica el error", async () => {
    const { buzon, hoja, registro, deps } = armar({ mails: [mailFinalizada("m1", "1234")] });
    hoja.fallarLecturas = 2;
    const r = await ejecutar(deps);
    expect(r.enviado).toBe(false);
    expect(r.error).toMatch(/planilla/i);
    expect(buzon.enviados).toEqual([]);
    expect(registro.numeros).toEqual([]);
  });
});

describe("Adaptadores nulos", () => {
  it("Dado los adaptadores nulos, cuando corre el proceso un lunes, entonces termina sin errores", async () => {
    const r = await ejecutar({
      buzon: new NuloBuzon(),
      planilla: new NulaPlanilla(),
      registro: new NuloRegistro(),
      reloj: new NuloReloj(LUNES),
      vendedores: VENDEDORES,
      responsable: RESPONSABLE
    });
    expect(r.error).toBeUndefined();
  });
});

describe("@ESC-8 Fallas al guardar (hallazgo H4)", () => {
  it("Dado que falla el registro después de descontar, cuando corre el proceso, entonces se deshace el descuento y no se envía el informe", async () => {
    const { buzon, hoja, registro, deps } = armar({ mails: [mailFinalizada("m1", "1234")] });
    registro.registrar = async () => { throw new Error("El registro no responde"); };
    const r = await ejecutar(deps);
    expect(hoja.filas).toEqual(planilla());
    expect(r.enviado).toBe(false);
    expect(r.error).toMatch(/se deshizo/i);
    expect(buzon.enviados).toEqual([]);
  });

  it("Dado que falla el registro y tampoco se puede deshacer, cuando corre el proceso, entonces se pide revisar a mano y se nombran las operaciones", async () => {
    const { hoja, registro, deps } = armar({ mails: [mailFinalizada("m1", "1234")] });
    const guardar = hoja.guardar.bind(hoja);
    let llamadas = 0;
    hoja.guardar = async (filas) => {
      llamadas += 1;
      if (llamadas > 1) throw new Error("La planilla no responde");
      await guardar(filas);
    };
    registro.registrar = async () => { throw new Error("El registro no responde"); };
    const r = await ejecutar(deps);
    expect(r.enviado).toBe(false);
    expect(r.error).toMatch(/revisar a mano/i);
    expect(r.error).toContain("1234");
  });

  it("Dado que falla el guardado de la planilla, cuando corre el proceso, entonces no se registra nada y no se envía el informe", async () => {
    const { buzon, hoja, registro, deps } = armar({ mails: [mailFinalizada("m1", "1234")] });
    hoja.guardar = async () => { throw new Error("La planilla no responde"); };
    const r = await ejecutar(deps);
    expect(r.error).toMatch(/no se pudo guardar/i);
    expect(registro.numeros).toEqual([]);
    expect(buzon.enviados).toEqual([]);
  });
});

describe("@ESC-5 y @ESC-6 Avisos solo para el responsable", () => {
  it("Dado una operación con alerta, cuando corre el proceso, entonces los vendedores no ven el aviso", async () => {
    const { buzon, deps } = armar({ mails: [mailFinalizada("m3", "77", "Z-999: 1")] });
    await ejecutar(deps);
    const aVendedores = buzon.enviados.filter((e) => VENDEDORES.includes(e.destinatario));
    expect(aVendedores).toHaveLength(2);
    for (const envio of aVendedores) expect(envio.informe.cuerpo).not.toContain("77");
  });

  it("Dado que no hay alertas, cuando corre el proceso, entonces no se le escribe al responsable", async () => {
    const { buzon, deps } = armar({ mails: [mailFinalizada("m1", "1234")] });
    await ejecutar(deps);
    expect(buzon.enviados.some((e) => e.destinatario === RESPONSABLE)).toBe(false);
  });

  it("Dado que no se puede avisar al responsable, cuando corre el proceso, entonces se informa y los vendedores reciben igual el informe", async () => {
    const { buzon, deps } = armar({ mails: [mailFinalizada("m3", "77", "Z-999: 1")] });
    buzon.fallarEnvioA.add(RESPONSABLE);
    const r = await ejecutar(deps);
    expect(r.fallidos).toEqual([RESPONSABLE]);
    expect(buzon.enviados.map((e) => e.destinatario)).toEqual(VENDEDORES);
  });
});
