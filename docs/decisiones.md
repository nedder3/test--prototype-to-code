# Decisiones

Registro corto. Cada decisión lleva fecha, motivo y alternativa descartada.

| Fecha | Decisión | Motivo | Alternativa descartada |
| :- | :- | :- | :- |
| | Se mantiene el framework del artefacto original | Fidelidad | Migrar de framework |
| | Rediseño visual solo si la persona lo pide | Fidelidad al original | Rediseño por defecto |
| | Se cambia el componente, no el artefacto entero | Costo y riesgo | Regenerar todo |
| 2026-11-28 | Las operaciones canceladas o no finalizadas quedan fuera del proyecto: el stock no se toca | Lo dijo la persona en E0 | Avisar a comercial o depósito |
| 2026-11-28 | El ingreso de mercadería nueva se carga a mano en el Excel por una persona de depósito o administración | Lo dijo la persona en E0 | Cargarlo también por mail |
| 2026-11-28 | El informe se envía lunes, miércoles y viernes a las 8 am | Lo dijo la persona en E1 | Días corridos alternados |
| 2026-11-28 | Mail confuso, cantidad mayor a la existencia o producto ausente: no se descuenta y se lista como alerta en el informe | Lo dijo la persona en E1 | Avisar a una persona; permitir stock negativo |
| 2026-11-28 | Columnas del Excel: código, producto, existencia | Lo dijo la persona en E1 | Sumar unidad u otras columnas |
| 2026-11-28 | Cada operación se identifica por su número en el mail de comercial | Lo dijo la persona en E1 | Procesar cada mail sin número |
| 2026-11-28 | Gmail como correo; el proceso corre en la nube, programado | Lo dijo la persona en E2 | Computadora de la oficina |
| 2026-11-28 | La base de datos es Google Sheets en lugar de un archivo Excel | Lo dijo la persona en E2 | Archivo .xlsx en Drive |
| 2026-11-28 | TypeScript con Node y vitest | Elegido por la persona en E2 | Python; Google Apps Script |
| 2026-11-28 | Se leen los mails con "stock" en el asunto, y producto, cantidad y operación van en el cuerpo con formato acordado | Lo dijo la persona en E2 | IA que interpreta texto libre |
| 2026-11-28 | Una tarea programada de Claude ejecuta todo con los conectores de Gmail y Google Sheets; las reglas van en código TypeScript probado | Lo eligió la persona en E3 | Programa propio en la nube con la API de Google |
| 2026-11-28 | `.mcp.json` sigue vacío: los conectores de Google se conectan desde la app, con aprobación de la persona | Sin claves en archivos | Registrarlos a mano en `.mcp.json` |
| 2026-11-28 | Cinco rebanadas: R0 base, R1 leer mails, R2 descontar, R3 informe, R4 envío | Las confirmó la persona en E4 | Cuatro rebanadas sin R0 |
| 2026-11-28 | Formato provisional del mail: "Operación: número" y una línea "código: cantidad" por producto | Lo eligió la persona en E4 | Líneas con nombre de producto |
| 2026-11-28 | Git iniciado en esta carpeta, una rama corta por rebanada integrada sin commits de fusión | Lo pidió la persona en E4 | Trabajar sin historial |
| 2026-11-28 | Se envía el informe a cada vendedor por separado y un fallo no frena a los demás | Evita que un vendedor sin casilla bloquee al resto | Un solo mail con todos en copia |
| 2026-11-28 | Un mail con más de una operación se rechaza como alerta | Evita descuentos mal atribuidos (H1); la persona pidió corregir los altos | Procesar cada operación del mail por separado |
| 2026-11-28 | Una fila con existencia inválida no se toca y se avisa | Evita descontar sobre datos rotos (H2) | Tratarla como cero |
| 2026-11-28 | Si falla el registro de operaciones, se deshace el descuento de la planilla | Evita descontar dos veces (H4) | Registrar antes de descontar |
| 2026-11-28 | El informe de vendedores queda en texto plano, sin diseño ni marca | Lo decidió la persona en E6 | Mail HTML con diseño |
| 2026-11-28 | Las alertas van solo a un responsable en un mail aparte, y solo si hay avisos | Lo decidió la persona en E6: los vendedores no tienen que ver avisos internos | Alertas al final del mismo mail |
| 2026-11-28 | Se parte del texto de la idea: no hay artefacto original | Lo dijo la persona en E0 | Rearmar un original a partir de capturas |
