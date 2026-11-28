# Entorno y conectores: Control de stock automatizado por mail

> ETAPA 3 APROBADA por la persona el 2026-11-28 (mensaje en el chat: "Aprobada, seguí"), con las dos advertencias sobre la app abierta y el envío programado de Gmail. Armada con las respuestas de la persona del 2026-11-28. Cambia la forma de ejecutar respecto de la etapa 2: ver "Cambios sobre la arquitectura aprobada".

Criterio: se parte de `.mcp.json` vacío. Cada conector se suma solo si una etapa lo necesita y se justifica acá.

## Decisiones de la persona
- Quién ejecuta: una tarea programada de Claude hace todo (lee mails, descuenta en la planilla, arma el informe y lo envía), usando el conector de Google. (dicho por la persona)
- Las reglas viven en código TypeScript con pruebas por escenario ESC. Claude llama a ese código para decidir; no las interpreta por su cuenta. (dicho por la persona)
- Envío: se usa el envío programado de Gmail para que el mail salga a las 8 am. (dicho por la persona)

## Cambios sobre la arquitectura aprobada
- La etapa 2 decía "en la nube, programado, sin computadora encendida". Con una tarea programada de Claude eso cambia: la tarea corre en la computadora de quien la crea y solo mientras la aplicación de Claude está abierta. Si está cerrada a la hora, corre al volver a abrirla y el informe podría salir tarde.
- Los puertos Buzón, Planilla y Registro ahora los atiende el conector de Google. El código TypeScript sigue teniendo adaptadores falsos y nulos para las pruebas, y las reglas siguen siendo las mismas.
- El Reloj y el Orquestador siguen: el orquestador decide si hoy toca enviar (lunes, miércoles o viernes) aunque la tarea se dispare otro día.

## Conectores
| Conector | Para qué | ¿Se suma? | Estado |
| :- | :- | :- | :- |
| Gmail (conector de Google) | Buscar mails con "stock" en el asunto y enviar el informe | Sí, justificado: es la única forma de leer y enviar mails sin armar claves propias | no conectado todavía |
| Google Sheets (conector de Google) | Leer y actualizar existencias, y guardar el registro de operaciones | Sí, justificado: es la base de datos elegida | no conectado todavía |

- Los conectores de Google se conectan desde la aplicación de Claude con la cuenta de Google de la empresa, no escribiendo claves. Por eso `.mcp.json` queda vacío hasta que la persona los apruebe y se vea cómo se registran.
- Gmail: el listado visible de funciones incluye crear borradores y reenviar, y no confirma que pueda enviar ni programar un envío. Hay que verificarlo al conectarlo. Si no puede, el mail sale en cuanto corre la tarea y se programa la tarea un poco antes de las 8 am, o se arma un borrador para enviarlo a mano.
- Google Sheets: leer valores y actualizarlos están disponibles.

## Variables de entorno (solo nombres)
ninguna: la autenticación la maneja el conector. Si más adelante hace falta alguna, se agrega a `.env.example` sin valores.

Las claves viven solo en un archivo `.env` local o en variables de entorno. Nunca en el código ni en el HTML final.

## Paralelismo
Secuencial. Cada paso depende del anterior: leer mails, descontar, armar informe, enviar.

## Riesgos de este entorno
- Si la aplicación de Claude no está abierta a las 8 am, el informe se demora.
- Una tarea de Claude es menos predecible que un programa fijo: por eso las reglas van en código probado y la tarea solo lo ejecuta.
- Si el conector de Gmail falla dos veces, la tarea se detiene y avisa en vez de seguir.
- Los permisos de lectura de correo los da quien administra la cuenta de Google.

## Pendiente de confirmar
- Qué computadora va a tener la aplicación abierta los lunes, miércoles y viernes por la mañana.
- Formato exacto del cuerpo del mail con ejemplo inventado: lo pasa Comercial.
- Lista de casillas de los vendedores y quién la mantiene.
- Ubicación de la planilla en Google Drive y quién tiene permiso de edición.
- A quién se avisa si falla el envío.
