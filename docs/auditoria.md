# Auditoría: Control de stock automatizado por mail

> ETAPA 5 APROBADA por la persona el 2026-11-28 (mensaje en el chat: "Aprobada, seguí"), con los hallazgos medios y bajos abiertos. Auditoría hecha por Sonnet (clase B) el 2026-11-28 sobre el código de `main`. La persona pidió corregir los 3 hallazgos altos (H1, H2 y H4) y se corrigieron con prueba primero: ahora pasan 51 pruebas y 0 errores de tipos. Los medios y bajos siguen abiertos.

## Estado de los hallazgos altos
| Hallazgo | Estado | Qué se hizo |
| :- | :- | :- |
| H1 Mail con varias operaciones | corregido | Un mail con más de un "Operación:" no se procesa y queda como alerta. Cubierto con 2 pruebas |
| H2 Existencia que no es un número | corregido | La fila inválida no se toca y queda como alerta. Una operación que la pide no se descuenta. Cubierto con 4 pruebas |
| H4 Fallo del registro tras guardar | corregido | Si falla el registro se deshace el descuento y no se envía el informe. Si tampoco se puede deshacer, el error pide revisar a mano y nombra las operaciones. El mensaje de guardado ya no confunde. Cubierto con 3 pruebas |
## Cómo se auditó
1. Pasada barata: se corrieron las pruebas y el chequeo de tipos, se buscaron claves en los archivos y en el historial de git, y se corrió `npm audit`.
2. Se contrastó cada escenario ESC con sus pruebas.
3. Se leyó el código buscando casos que las pruebas no cubren. Los hallazgos marcados "probado" se verificaron con una prueba temporal que se borró después; los marcados "por lectura" no se ejecutaron.

## Lista de control

### Generales
- [x] Todas las pruebas pasan y cada ESC tiene al menos una: 41 pruebas pasan, 4 archivos, 0 errores de tipos. ESC-1 a ESC-9 tienen prueba.
- [x] No hay claves ni datos reales en el código, los ejemplos ni el historial: las únicas coincidencias de la búsqueda son los patrones de la guardia `.claude/hooks/revisar-claves-commit.mjs` (falsos positivos). Los mails de ejemplo usan `ejemplo.test`. No hay archivos `.env` versionados.
- [x] El texto que viene de la IA se muestra como texto: no aplica, el sistema no usa IA. El informe es texto plano, nunca HTML.
- [x] Contraste, foco y teclado: no aplica, el sistema no tiene pantalla propia. El resultado es un mail de texto plano.

### Reglas del negocio (cada una con su prueba)
- [x] El stock no se descuenta hasta que se finaliza la operación comercial: ESC-2, con la salvedad del hallazgo H6.
- [x] La finalización se informa mediante un mail de comercial: ESC-1 y ESC-5.
- [x] El informe se envía lunes, miércoles y viernes a las 8 am: ESC-4 y ESC-9, con la salvedad del hallazgo H8. La hora de las 8 am no la controla el código: la fija la tarea programada, que todavía no existe.

### Riesgos detectados por etapa
- [x] Etapa 1: Que el mail no tenga un formato claro. Cubierto con alerta (ESC-5), pero ver H1.
- [ ] Etapa 1: Que se procese dos veces el mismo mail. Cubierto en ESC-8, pero ver H4.
- [ ] Etapa 2: Que la cantidad a descontar supere la existencia. Cubierto en ESC-6, pero ver H2.
- [x] Etapa 2: Que el producto no figure en la planilla. Cubierto en ESC-7. Con mayúsculas distintas (por ejemplo `a-100`) se avisa como alerta, no se descuenta mal.
- [ ] Etapa 3: Que el informe salga con datos desactualizados. Cubierto en ESC-3, pero ver H3 y H4.
- [ ] Etapa 4: Que el mail no se envíe en horario. No verificable todavía: falta la tarea programada.
- [x] Etapa 4: Que no llegue a algún vendedor. Se envía por separado y se informa quién falló.

### Datos sensibles
- [x] Ninguno: solo productos y cantidades. Las pruebas usan datos inventados.

### Clase B
- [x] Auditoría con Sonnet. Los hallazgos H1, H2 y H4 son de gravedad alta pero no involucran datos sensibles ni impacto legal o de salud, así que no hace falta subir a clase C.

## Hallazgos

### Gravedad alta
**H1. Un mail con dos operaciones se mezcla en una sola** (probado)
- Dónde: `src/dominio/lector.ts`, función `leerCuerpo`.
- Evidencia: un cuerpo con `Operación: 1`, `A-100: 1`, `Operación: 2`, `B-200: 9` produce una sola operación, la 1, con las dos líneas. Las 9 unidades de B-200 se descuentan bajo la operación 1, sin alerta, y la operación 2 nunca se registra.
- Por qué importa: es un descuento silencioso mal atribuido. Además la operación 2 podría llegar después en otro mail y descontarse otra vez.
- Decisión que hace falta: ¿un mail puede traer varias operaciones? (punto abierto desde la etapa 1). Si no, el mail con más de un número debería ser una alerta.

**H2. Si la existencia de la planilla no es un número, se descuenta igual** (probado)
- Dónde: `src/dominio/conciliador.ts`.
- Evidencia: con existencia no numérica la operación se aplica y la existencia queda sin valor, sin ninguna alerta. Una celda con texto, o vacía, es normal en una planilla cargada a mano.
- Por qué importa: el informe saldría con un producto sin valor y el registro daría la operación por descontada.
- Falta: validar las filas al leer la planilla y avisar las inválidas.

**H4. Si falla el registro de operaciones después de guardar la planilla, se vuelve a descontar** (probado)
- Dónde: `src/aplicacion/orquestador.ts`, guardado de planilla y registro.
- Evidencia: con el registro roto, la planilla quedó descontada (10 pasó a 7), la corrida devolvió error y el registro quedó vacío. En la próxima corrida la misma operación se descuenta de nuevo.
- Además el mensaje de error dice "No se pudo guardar el descuento en la planilla", y en ese caso la planilla sí se guardó. Confunde a quien lo lea.
- No hay prueba para este camino.
- Decisión que hace falta: registrar la operación antes de descontar, o guardar las dos cosas juntas, o dejar el aviso claro para revisión manual.

### Gravedad media
**H3. Código repetido en la planilla da un informe incorrecto** (probado)
- Evidencia: dos filas con código A y existencias 5 y 2: tras descontar 1, las dos filas muestran 1. Se pierde el valor de cada una.
- Falta: avisar como alerta cuando hay códigos repetidos.

**H5. Las alertas se repiten en todos los informes** (por lectura)
- Los mails no se marcan como leídos. Cada corrida vuelve a leer todos los de "stock": un mail ilegible aparece como alerta en cada informe, para siempre.
- Una operación rechazada por falta de existencia se reintenta en cada corrida. Si después entra mercadería, se descuenta sola, sin aviso. Eso puede ser lo deseado, pero nadie lo decidió.
- Decisión que hace falta: cuánto tiempo hacia atrás se leen los mails y qué pasa con las operaciones rechazadas.

**H6. La palabra "stock" en el asunto es la única señal de operación finalizada** (por lectura)
- Un asunto como "Consulta de stock" o una respuesta que lo conserve cuenta como operación finalizada si el cuerpo tiene el formato. El sistema no verifica que sea de Comercial.
- Falta: confirmar con Comercial si usan un asunto más específico y, si corresponde, limitar los remitentes.

**H8. Si se pierde un día de envío, no se recupera** (por lectura)
- Si la aplicación de Claude está cerrada el lunes y se abre el martes, el sistema no envía y no descuenta, por diseño (ESC-9). Esto sale de la advertencia de la etapa 3 y no es un error de código, pero conviene que la persona lo conozca.

### Gravedad baja
**H7. Sin vendedores cargados, el resultado dice que se envió** (por lectura)
- En `ejecutar`, con la lista de vendedores vacía el resultado marca `enviado: true` sin haber enviado nada. La lista todavía no está definida.

**H9. Vulnerabilidades en herramientas de prueba** (probado con `npm audit`)
- 3 avisos (1 moderado, 2 críticos) en paquetes de `vitest` y sus dependencias. Son solo herramientas de desarrollo; no forman parte de lo que se ejecuta con los mails. El arreglo que propone npm es una actualización con cambios incompatibles y no se aplicó.

**H10. Instalación bloqueó un script de `esbuild`** (probado)
- npm avisó que el script de instalación de `esbuild` quedó bloqueado. Las pruebas corren igual. No hace falta actuar salvo que las pruebas empiecen a fallar al instalar en otra computadora.

**H11. Pruebas que faltan** (por lectura)
- Fallo al guardar la planilla y al registrar (H4).
- Existencia inválida y códigos repetidos (H2, H3).
- Mail con dos operaciones (H1).
- Lista de vendedores vacía (H7).

### No auditable todavía
- El adaptador real con Gmail y Google Sheets no existe, así que no se pudo revisar permisos, manejo de claves ni el envío programado.
- Las guardias de `.claude/hooks/` no se probaron en esta auditoría.

## Resumen
3 hallazgos altos (H1, H2, H4): corregidos. 4 medios (H3, H5, H6, H8) y 4 bajos (H7, H9, H10, H11): abiertos. De H11 ya se agregaron las pruebas de mail con varias operaciones, existencia inválida y fallas de guardado; faltan las de código repetido y lista de vendedores vacía. Conviene resolver H3, H5 y H6 antes de conectar los mails reales, y definir con Comercial el asunto exacto.
