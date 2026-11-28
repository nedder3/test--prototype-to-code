# Control de stock automatizado por mail

Descuenta el stock de las operaciones comerciales ya finalizadas y avisa a los vendedores, por mail, cuánta existencia hay de cada producto antes de ofrecerlo.

![Stack](https://img.shields.io/badge/stack-TypeScript%20%2B%20Node-3178c6)
![Arquitectura](https://img.shields.io/badge/arquitectura-monolito%20modular%20con%20puertos-555)
![Pruebas](https://img.shields.io/badge/pruebas-55%20pasan-2ea44f)
![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-fe5196)

> **Estado:** las reglas de negocio están construidas y probadas con adaptadores de prueba. Todavía **no está conectado a Gmail ni a Google Sheets**: no leyó ni envió ningún mail real. Ver "Qué falta" en el punto 6.

## 1. Resumen ejecutivo y capacidades

**Problema:** los vendedores necesitan saber si hay existencia antes de ofrecer un producto, y el stock solo debe bajar cuando una operación comercial se finaliza de verdad.

**Qué hace**
1. Lee los mails de Comercial que tienen la palabra "stock" en el asunto y saca el número de operación, el producto y la cantidad.
2. Descuenta cada operación en la planilla, una sola vez.
3. Arma un informe con la existencia al día de cada producto.
4. Lo envía a cada vendedor, por separado, los lunes, miércoles y viernes a las 8 am (hora de Argentina).
5. Si algo no se puede procesar, avisa a un responsable en un mail aparte. Los vendedores no ven esos avisos.

**Reglas del negocio** (de `.claude/rules/negocio.md` y `docs/especificacion.md`)
- El stock no se descuenta hasta que se finaliza la operación comercial correspondiente.
- La finalización se informa mediante un mail de Comercial, con un número de operación.
- El informe se envía lunes, miércoles y viernes a las 8 am.
- Cada operación se descuenta una sola vez, identificada por su número.
- Si el mail no se entiende, si la cantidad supera la existencia, si el producto no figura o si la existencia de la planilla no es un número válido, no se descuenta nada y se avisa al responsable.
- Un mail con más de una operación se rechaza y se avisa.
- Las operaciones canceladas o no finalizadas quedan fuera del proyecto: el stock no se toca.

## 2. Arquitectura visual

Monolito modular. Todo lo que está fuera del código (correo, planilla, reloj, registro de operaciones) va detrás de un puerto con adaptadores falso y nulo para las pruebas. El adaptador real lo cubrirá una tarea programada de Claude con los conectores de Google.

```mermaid
flowchart LR
  reloj["Tarea programada<br/>lun, mié y vie 8 am"] --> orq["Orquestador"]
  orq --> lec["Lector de operaciones"]
  lec -->|"mails con 'stock' en el asunto"| gmail[("Gmail")]
  lec --> conc["Conciliador de stock"]
  conc <--> hoja[("Google Sheets<br/>código, producto, existencia")]
  conc --> inf["Armador del informe"]
  inf --> env["Envío a cada vendedor"]
  conc -->|"si hay avisos"| av["Aviso al responsable"]
  env --> gmail
  av --> gmail
```

| Pieza | Archivo |
| :- | :- |
| Valores del negocio | `src/config.ts` |
| Lector de operaciones | `src/dominio/lector.ts` |
| Conciliador de stock | `src/dominio/conciliador.ts` |
| Informe y avisos | `src/dominio/informe.ts` |
| Orquestador | `src/aplicacion/orquestador.ts` |
| Puertos | `src/puertos.ts` |
| Adaptadores falsos y nulos | `src/adaptadores/` |

El mapa completo del proceso de trabajo está en `docs/mapa.md`.

## 3. Auditoría de complejidad (Big-O)

Con m mails, l líneas por mail, o operaciones, p productos y v vendedores:

| Operación | Costo | Por qué |
| :- | :- | :- |
| Leer mails | O(m · l) | Se recorre cada línea una vez |
| Descontar | O(o · l + p) | La planilla se indexa por código: no hay recorridos anidados sobre los productos |
| Armar el informe | O(p log p) | Ordenar por código |
| Enviar | O(v) | Un mail por vendedor |

El volumen esperado es bajo (unos pocos mails por día y una planilla de productos). No queda ningún O(n²).

## 4. Contratos

**Variables de entorno:** ninguna. Ver `.env.example` (sin valores). La autenticación la manejan los conectores de Google desde la aplicación.

**Mail de Comercial (formato provisional, falta que Comercial lo confirme)**
```
Asunto: stock - operación finalizada
Operación: 1234
A-100: 3
B-200: 5
```
Un mail por operación. Cada línea es `código: cantidad` con una cantidad entera mayor a cero.

**Planilla de Google Sheets:** columnas `código`, `producto` y `existencia`. La existencia tiene que ser un número mayor o igual a cero.

**Informe a vendedores (texto plano, datos inventados)**
```
Asunto: Existencia de productos al 30/11/2026

Existencia al día 30/11/2026

A-100 - Producto de prueba A: 7
B-200 - Producto de prueba B: 0 (sin existencia)
```

**Aviso al responsable, solo si hay avisos**
```
Asunto: Stock: avisos para revisar al 30/11/2026 (2)

Avisos para revisar a mano

- m9: El mail no trae el número de operación.
- 77: El producto no figura en la planilla.
```

## 5. Galería visual

No hay pantallas: el producto es un mail de texto plano y una planilla. Los ejemplos del punto 4 son reales, generados por el código con datos inventados. Todavía no hay capturas de mails reales porque los conectores no están conectados.

## 6. Guía de despliegue y ejecución

**Probar el código en tu computadora**
1. Instalá Node 22 o más nuevo.
2. En esta carpeta: `npm install`
3. Pruebas: `npm test` (deberían pasar las 55).
4. Chequeo de tipos: `npm run typecheck`

**Qué falta para usarlo de verdad**
1. Conectar el conector de Gmail y el de Google Sheets desde la aplicación de Claude, con la cuenta de Google de la empresa.
2. Crear la planilla en Google Sheets con las tres columnas, y una hoja aparte para el registro de operaciones ya descontadas.
3. Escribir el adaptador real y la tarea programada de Claude que corre los lunes, miércoles y viernes antes de las 8 am.
4. Definir la lista de casillas de los vendedores y la casilla del responsable de avisos.
5. Acordar con Comercial el asunto y el formato exacto del mail.
6. Verificar si Gmail permite programar el envío; si no, el mail sale cuando corre la tarea.

**Límite conocido:** la tarea programada de Claude corre en la computadora de quien la crea y solo mientras la aplicación está abierta. Si está cerrada a las 8 am, corre al volver a abrirla; el día perdido no se recupera.

No hay Docker ni CI/CD en este proyecto (`docs/despliegue.md`).

## 7. Entregables

1. `docs/ficha-artefacto.md`: ficha de la etapa 0.
2. `docs/especificacion.md`: reglas y escenarios ESC-1 a ESC-9.
3. `docs/arquitectura.md`: módulos y puertos.
4. `docs/entorno.md`: conectores y riesgos del entorno.
5. `docs/rebanadas.md`: rebanadas y estado de la implementación.
6. `docs/auditoria.md`: hallazgos de la auditoría y su estado.
7. `docs/ux.md`: qué ve cada persona y accesibilidad.
8. `docs/decisiones.md`: todas las decisiones con fecha.
9. `docs/entrega.md`: lo entregado, lo pendiente y cómo publicar.
10. `docs/mapa.md`, `docs/flujo.md`: el proceso de trabajo de la etapa 0 a la 7.

**Reproducir las pruebas:** `npm install` y después `npm test`. Los escenarios se referencian con `@ESC-n` en el nombre de cada prueba, en `tests/`.

**Commits:** una sola línea con el estilo `tipo(alcance): descripción` en inglés (Conventional Commits 1.0.0). Detalle en `.claude/skills/commits-trazables/SKILL.md`.
