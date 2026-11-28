# Entrega: Control de stock automatizado por mail

> ETAPA 7 APROBADA por la persona el 2026-11-28 (mensaje en el chat: "Aprobada, cerrar"). Proyecto cerrado y publicado. Fecha: 2026-11-28.

## Qué se entrega
- Código TypeScript con las reglas del negocio: lector de mails, conciliador de stock, informe, avisos y orquestador, con puertos y adaptadores falsos y nulos.
- 55 pruebas que pasan, en 4 archivos. Los 9 escenarios ESC-1 a ESC-9 tienen al menos una prueba.
- README con resumen, arquitectura, costos, formatos, guía de ejecución y lista de entregables.
- Documentos de cada etapa en `docs/` y registro de decisiones con fecha.
- Historial de git de 24 commits, todos de una sola línea con el estilo del proyecto, sin firmas.

## Revisión antes de entregar (hecha el 2026-11-28)
| Control | Resultado |
| :- | :- |
| Pruebas y tipos | 55 pruebas pasan, 0 errores de tipos |
| Claves en archivos e historial | Ninguna. Las únicas coincidencias eran los patrones de la guardia de claves |
| Archivos de claves versionados | Ninguno. Solo `.env.example`, sin valores |
| Datos reales | Ninguno. Los ejemplos y las pruebas usan datos inventados y casillas `ejemplo.test` |
| Estilo del historial | 22 commits revisados con la guardia de formato, 22 cumplen `tipo(alcance): descripción` en una línea |
| Firmas automáticas en commits | Ninguna |

## Lo que NO está hecho
- No hay adaptador real: el sistema no está conectado a Gmail ni a Google Sheets y nunca leyó ni envió un mail real.
- No existe la tarea programada de lunes, miércoles y viernes a las 8 am.
- No existe la planilla de Google Sheets ni la hoja de registro de operaciones.
- Falta la lista de casillas de los vendedores y la casilla del responsable de avisos.
- El formato del mail de Comercial es provisional y no está confirmado.
- No se verificó que Gmail permita programar el envío.
- Las guardias de `.claude/hooks/` no se probaron en la auditoría.

## Pendientes abiertos de la auditoría (`docs/auditoria.md`)
- H3 código repetido en la planilla; H5 alertas que se repiten en cada informe y operaciones rechazadas que se reintentan; H6 el asunto "stock" es la única señal de operación finalizada; H8 un día de envío perdido no se recupera.
- H7 sin vendedores el resultado dice que se envió; H9 avisos de npm en herramientas de prueba; H10 script de `esbuild` bloqueado; H11 faltan pruebas de código repetido y lista de vendedores vacía.

## Errores heredados
- No hay original, así que no hay errores heredados.

## Preguntas de la etapa 0 y cómo quedaron
| Pregunta | Estado |
| :- | :- |
| Columnas y formato de la planilla | Respondida: código, producto y existencia |
| Dónde se guarda y quién la mantiene | Parcial: la mantiene una persona de depósito o administración; la ubicación en Drive falta |
| Cómo es el mail de Comercial | Parcial: formato provisional con asunto "stock"; falta que Comercial lo confirme |
| Operaciones canceladas o no finalizadas | Respondida: quedan fuera del proyecto |
| A qué casillas se envía | Parcial: a cada vendedor por su casilla; faltan las direcciones |
| Cómo se carga el ingreso de mercadería | Respondida: a mano en la planilla |

## Publicación manual guiada
Destino indicado por la persona: el repositorio `nedder3/test--prototype-to-code` en GitHub. Al revisarlo se vio que está vacío y que es **público**: cualquiera puede ver lo que se suba. Se subió la rama `main` el 2026-11-28 por orden de la persona, con su clave SSH.

Pasos, si la persona lo hace sola:
1. Abrí una terminal en esta carpeta.
2. Agregá el destino: `git remote add origin git@github.com:nedder3/test--prototype-to-code.git`
3. Subí la rama principal: `git push -u origin main`
4. Entrá al repositorio en GitHub y revisá que estén los archivos y que no haya claves.

El disparo automático desde GitHub es opcional y solo hacia una versión privada; no se configuró.

## Para entregar
- [x] README en lenguaje claro y `.env.example` sin valores reales.
- [x] Sin claves ni datos reales en el repositorio ni en el historial.
- [x] Publicación: `main` subida a `nedder3/test--prototype-to-code`.
