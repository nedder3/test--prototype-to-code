#!/usr/bin/env node
// Guardia: antes de `git commit -m`, exige el estilo del proyecto. Código 2 = bloquear.
// Formato: tipo(alcance): descripción en inglés, en imperativo, una sola línea, sin cuerpo ni pie y sin punto final.
import { readFileSync } from "node:fs";

const TIPOS = ["feat", "fix", "docs", "test", "refactor", "perf", "chore", "build", "ci"];
const FORMATO = new RegExp("^(" + TIPOS.join("|") + ")\\(([a-z0-9][a-z0-9.,-]*)\\)!?: ([a-z0-9`].+)$");

/* Saca los argumentos de -m / --message / -am respetando comillas simples y dobles. */
export function mensajes(comando) {
  const fuera = [];
  const re = /(?:^|\s)(?:-[a-zA-Z]*m|--message)(?:=|\s+)("(?:[^"\\]|\\.)*"|'[^']*'|[^\s"']+)/g;
  let m;
  while ((m = re.exec(comando)) !== null) {
    let v = m[1];
    if (v[0] === '"' || v[0] === "'") v = v.slice(1, -1);
    fuera.push(v.replace(/\\"/g, '"'));
  }
  return fuera;
}

export function revisar(comando) {
  const her = comando.match(/\$\(\s*cat\s*<<-?\s*(['"]?)([A-Za-z_]\w*)\1[^\n]*\n([\s\S]*?)\n[ \t]*\2[ \t]*(?:\n|$|\)|")/);
  if (her) return revisarTexto(her[3].trim()); // el mensaje viene en un heredoc: se lee igual
  if (/\$\(|<<|`/.test(comando.replace(/"[^"]*`[^"]*"/g, ""))) return null; // mensaje armado por otro script: no se puede leer, se deja pasar
  if (/--amend\b.*--no-edit|--no-edit\b.*--amend/.test(comando)) return null;
  const ms = mensajes(comando);
  const f = comando.match(/(?:^|\s)(?:-[a-zA-Z]*F|--file)(?:=|\s+)(\S+)/);
  if (f) {
    try { return revisarTexto(readFileSync(f[1].replace(/^['"]|['"]$/g, ""), "utf8").trim()); }
    catch { return "No pude leer el archivo del mensaje (-F). Usá -m con una sola línea."; }
  }
  if (!ms.length) return null; // sin -m se abre el editor: no hay nada que leer
  if (ms.length > 1) return "El mensaje tiene más de una parte (cuerpo o pie). En este proyecto el commit es una sola línea.";
  return revisarTexto(ms[0]);
}

function revisarTexto(msg) {
  if (/\n/.test(msg)) return "El mensaje tiene varias líneas. En este proyecto el commit es una sola línea, sin cuerpo ni pie, y eso incluye las firmas automáticas tipo Co-Authored-By: no se agregan.";
  if (!FORMATO.test(msg)) return "El mensaje no sigue `tipo(alcance): descripción`. Tipos: " + TIPOS.join(", ") + ". El alcance es obligatorio y va en minúscula, por ejemplo `feat(ui): add ...`.";
  if (/\.$/.test(msg)) return "El mensaje termina con punto. Sacalo.";
  const largo = msg.length;
  if (largo < 20 || largo > 140) return "El mensaje mide " + largo + " caracteres. Tiene que describir el cambio con entre 20 y 140.";
  if (/co-authored-by|generated with/i.test(msg)) return "El mensaje no lleva firmas ni pies automáticos.";
  return null;
}

if (process.argv[1] && import.meta.url === new URL(process.argv[1], "file://").href) {
  let entrada = {};
  try { entrada = JSON.parse(readFileSync(0, "utf8")); } catch { process.exit(0); }
  const comando = entrada?.tool_input?.command ?? "";
  if (!/\bgit\b[^|;&\n]*\scommit\b/.test(comando)) process.exit(0);
  const problema = revisar(comando);
  if (problema) {
    process.stderr.write("Commit bloqueado: " + problema + " Mirá .claude/skills/commits-trazables/SKILL.md.\n");
    process.exit(2);
  }
}
process.exit(0);
