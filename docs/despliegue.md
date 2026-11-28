# Despliegue: Control de stock automatizado por mail

> ETAPA 7 ACTUALIZADA, PENDIENTE DE APROBACIÓN FINAL. Con lo decidido en las etapas 2 y 3.

## Qué se decidió
- Stack: TypeScript con Node, pruebas con vitest. (etapa 2)
- Dónde corre: una tarea programada de Claude, con los conectores de Gmail y Google Sheets. Corre en la computadora de quien la crea y solo mientras la aplicación de Claude está abierta. (etapa 3)
- Docker: no se usa. No hay contenedores ni servidor propio.
- CI/CD: no hay. Las pruebas se corren a mano con `npm test`.
- Servicios de respaldo: ninguno.

## Archivos de despliegue
- Ninguno. No hay Dockerfile ni flujo de integración continua.

## Lo que falta antes de usarlo de verdad
- Conectar Gmail y Google Sheets desde la aplicación de Claude.
- Escribir el adaptador real y crear la tarea programada de lunes, miércoles y viernes antes de las 8 am.
- Crear la planilla y la hoja de registro de operaciones.
- Definir las casillas de los vendedores y del responsable.
- Verificar si Gmail permite programar el envío.

## Reglas
- Las claves viven en un `.env` local o en el almacén de secretos de la plataforma. Nunca en el código, la imagen ni el repositorio. Hoy no hay ninguna.
- Nada se ejecuta ni se publica sin tu orden escrita.
