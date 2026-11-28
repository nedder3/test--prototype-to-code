# Arquitectura: Control de stock automatizado por mail

> ETAPA 2 APROBADA por la persona el 2026-11-28 (mensaje en el chat: "Aprobada, seguí"), incluidas las 4 propuestas de Claude. Armada con las respuestas de la persona del 2026-11-28. Lo marcado "propuesta" lo sugirió Claude y falta que la persona lo confirme.

Criterio: monolito modular. Cada capacidad externa (correo, planilla, reloj) va detrás de un puerto con adaptador real, falso y nulo. No hay artefacto original, así que no hay framework heredado.

## Decisiones de la persona
- Correo: Gmail / Google Workspace.
- Dónde corre: en la nube, programado. No depende de ninguna computadora encendida.
- Base de datos: planilla de Google Sheets (cambio respecto del "Excel" del texto original).
- Lenguaje: TypeScript con Node, pruebas con vitest.
- Qué mails se leen: los que tienen la palabra "stock" en el asunto.
- Datos del mail: producto, cantidad y número de operación van en el cuerpo con un formato acordado. Esto reemplaza al "texto libre" de la etapa 0. El formato exacto se define en `/etapa-3` con ejemplos de Comercial.

## Flujo
```mermaid
flowchart LR
  reloj["Programador en la nube<br/>lun, mié y vie 8 am"] --> orq["Orquestador"]
  orq --> lec["Lector de operaciones"]
  lec -->|"mails con 'stock' en el asunto"| gmail[("Gmail")]
  lec --> conc["Conciliador de stock<br/>(reglas R1, R4, R5)"]
  conc <--> hoja[("Google Sheets<br/>código, producto, existencia")]
  conc --> inf["Armador del informe"]
  inf --> env["Envío a vendedores"]
  env --> gmail
```

## Módulos
| Módulo | Qué hace | Capa | Escenarios |
| :- | :- | :- | :- |
| Lector de operaciones | Busca mails con "stock" en el asunto y extrae número de operación, producto y cantidad. Los que no cumplen el formato pasan como alerta | dominio | ESC-1, ESC-5 |
| Conciliador de stock | Descuenta en la planilla cada operación una sola vez. Si no alcanza la existencia o el producto no existe, no descuenta y genera alerta | dominio | ESC-2, ESC-6, ESC-7, ESC-8 |
| Armador del informe | Reúne la existencia vigente y las alertas en un mail legible | dominio | ESC-3 |
| Orquestador | Decide si hoy toca enviar y encadena los pasos | aplicación | ESC-4, ESC-9 |
| Puerto Buzón | Lee mails y envía el informe. Adaptadores: Gmail real, falso y nulo | puerto | ESC-1, ESC-4 |
| Puerto Planilla | Lee existencias y las actualiza. Adaptadores: Google Sheets real, falso y nulo | puerto | ESC-3, ESC-6 |
| Puerto Reloj | Da la fecha y hora actual, en hora de Argentina. Adaptadores: real y falso | puerto | ESC-4, ESC-9 |
| Puerto Registro de operaciones | Recuerda qué números de operación ya se descontaron. Adaptadores: real, falso y nulo | puerto | ESC-8 |

## Propuestas de Claude (por confirmar)
- Registro de operaciones procesadas: una hoja aparte dentro de la misma planilla de Google Sheets. Evita sumar otra base de datos. La persona de depósito no tendría que tocarla.
- Momento del descuento: descontar al armar el informe de las 8 am, no apenas llega cada mail. Así el informe y el Excel siempre coinciden. Afecta la duda abierta de la etapa 1.
- Mails con varios productos: una línea por producto con el mismo número de operación. Si una línea falla, falla toda la operación y se informa.
- Hora: se programa a las 8 am de Argentina (UTC-3), sin cambio de horario.

## Qué pasa si algo falla
- Si Gmail o Google Sheets no responden, no se descuenta nada, se reintenta una vez y, si sigue fallando, se envía un aviso de error. A quién va el aviso queda por confirmar.
- Los errores se muestran en lenguaje claro en el informe, no como códigos.

## Costo y tamaño
- Volumen bajo: unos pocos mails por día y una planilla de productos. No hay recorridos anidados sobre datos grandes: cruzar operaciones con productos se hace con un índice por código, costo proporcional a la suma de ambas listas.
- Sin IA en el flujo: costo variable cero. Solo la nube programada, de costo bajo o gratuito según el proveedor.

## Pendiente de decidir en /etapa-3
- Formato exacto del cuerpo del mail y ejemplo con datos inventados.
- Servicio de nube para el programador (el conector de Gmail y de Google Sheets se justifica por escrito).
- Cuenta o credenciales de Google y variables de entorno (solo nombres).
- Quién administra la cuenta de Google y los permisos de lectura de correo.
