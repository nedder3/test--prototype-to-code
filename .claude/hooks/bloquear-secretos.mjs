#!/usr/bin/env node
// Guardia: impide leer o escribir archivos de claves. Sale con código 2 para bloquear.
import { basename } from "node:path";

let texto = "";
for await (const trozo of process.stdin) texto += trozo;

let entrada = {};
try { entrada = JSON.parse(texto); } catch { process.exit(0); }

const herramienta = entrada.tool_name || "";
const datos = entrada.tool_input || {};

const esArchivoSecreto = (ruta) => {
  const nombre = basename(String(ruta || ""));
  if (/^\.env(\..+)?$/.test(nombre) && nombre !== ".env.example") return true;
  if (/\.(pem|key|p12|pfx)$/i.test(nombre)) return true;
  return ["id_rsa", "id_ed25519", "credentials.json", "service-account.json"].includes(nombre);
};

const bloquear = (motivo) => {
  process.stderr.write(motivo + "\n");
  process.exit(2);
};

if (["Edit", "Write", "Read"].includes(herramienta) && esArchivoSecreto(datos.file_path)) {
  bloquear("Bloqueado: " + basename(datos.file_path) + " guarda claves. Usá una variable de entorno y .env.example sin valores reales.");
}

if (["Grep", "Glob"].includes(herramienta)) {
  const objetivos = [datos.path, datos.glob, datos.pattern].filter((x) => typeof x === "string");
  if (objetivos.some((x) => esArchivoSecreto(x) || /(^|[\/*])\.env(\.(?!example)[\w-]+)?$/.test(x))) {
    bloquear("Bloqueado: la búsqueda apunta a un archivo de claves. Usá .env.example para ver los nombres de las variables.");
  }
}

if (herramienta === "Bash" && typeof datos.command === "string") {
  const lee = /\b(cat|less|more|head|tail|type|source|grep|rg|sed|awk|base64|strings|xxd|od|nl|tac|cut|sort|uniq|jq|yq)\b[^|;&\n]*\s\.?\/?[\w./-]*\.env(\.[\w-]+)?(\s|$)/;
  const exporta = /\b(printenv|env)\b\s*(\||$)/;
  const enLinea = /\b(node|python3?|ruby|perl|php)\b\s+(-e|-c|-r)\b[^\n]*\.env\b(?!\.example)/;
  const copia = /\b(cp|mv|ln|scp|rsync|tee|dd|install)\b[^|;&\n]*\.env(\.[\w-]+)?(\s|$)/;
  const redir = /<\s*\.?\/?[\w./-]*\.env(\.[\w-]+)?(\s|$)/;
  const partes = datos.command.split(/&&|\|\||;|\||\n/).map((s) => s.replace(/\.env\.example\b/g, ""));
  if (partes.some((s) => lee.test(s) || copia.test(s) || redir.test(s)) || exporta.test(datos.command) || enLinea.test(datos.command)) {
    bloquear("Bloqueado: el comando podría mostrar claves. Pedí a la persona que revise la variable por su cuenta.");
  }
}
process.exit(0);
