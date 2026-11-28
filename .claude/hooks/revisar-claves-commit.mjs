#!/usr/bin/env node
// Guardia: antes de un commit, busca patrones de claves en los cambios. Código 2 = bloquear.
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";

/* Solo actúa si el comando es un git commit (también con git -C ruta commit). */
let entrada = {};
try { entrada = JSON.parse(readFileSync(0, "utf8")); } catch { /* sin entrada legible: no hay comando que revisar */ }
if (!/\bgit\b[^|;&\n]*\scommit\b/.test(entrada?.tool_input?.command ?? "")) process.exit(0);

const PATRONES = [
  [/sk-ant-[A-Za-z0-9_-]{20,}/, "clave de Anthropic"],
  [/AKIA[0-9A-Z]{16}/, "clave de AWS"],
  [/gh[pousr]_[A-Za-z0-9]{30,}/, "token de GitHub"],
  [/xox[baprs]-[A-Za-z0-9-]{10,}/, "token de Slack"],
  [/-----BEGIN (RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/, "clave privada"],
  [/(api[_-]?key|secret|token|password|passwd|clave)\s*[:=]\s*["'][^"'\s]{12,}["']/i, "valor sensible asignado en el código"]
];

const leer = (args) => {
  try { return execFileSync("git", args, { encoding: "utf8", maxBuffer: 20_000_000 }); } catch { return ""; }
};

/* Los archivos nuevos que todavía no pasaron por git add no salen en git diff: se leen aparte. */
let archivosNuevos = "";
for (const ruta of leer(["ls-files", "--others", "--exclude-standard"]).split("\n").filter(Boolean)) {
  try {
    const dato = statSync(ruta);
    if (!dato.isFile() || dato.size > 1_000_000) continue;
    archivosNuevos += readFileSync(ruta, "utf8").split("\n").map((l) => "+" + l).join("\n") + "\n";
  } catch { /* si no se puede leer, se sigue */ }
}

const cambios = leer(["diff", "--cached", "-U0"]) + "\n" + leer(["diff", "-U0"]) + "\n" + archivosNuevos;
const hallazgos = [];
for (const linea of cambios.split("\n")) {
  if (!linea.startsWith("+") || linea.startsWith("+++")) continue;
  for (const [patron, nombre] of PATRONES) {
    if (patron.test(linea)) hallazgos.push(nombre);
  }
}
if (hallazgos.length) {
  const unicos = [...new Set(hallazgos)].join(", ");
  process.stderr.write("Commit bloqueado: se detectó posible " + unicos + ". Sacalo del cambio. Si ya se subió en algún lado, tratala como expuesta y rotala. Si es un falso positivo, anotalo en docs/decisiones.md y pedí confirmación a la persona.\n");
  process.exit(2);
}
process.exit(0);
