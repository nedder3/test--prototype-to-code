# Rebanadas: Control de stock automatizado por mail

> ETAPA 4 APROBADA por la persona el 2026-11-28 (mensaje en el chat: "Aprobada, seguí"). Rebanadas confirmadas por la persona el 2026-11-28. Resultado real: 41 pruebas pasan y el chequeo de tipos no marca errores.

## MVP
- Objetivo: Enviar a los vendedores por mail el stock actualizado de la planilla, descontando las operaciones comerciales ya finalizadas.
- Pasos del proceso incluidos: 1 Leer mails de operaciones finalizadas; 2 Descontar stock; 3 Armar informe de existencias; 4 Enviar informe a vendedores
- Entrega: Un mail los lunes, miércoles y viernes a las 8 am con la existencia al día de cada producto y las alertas por revisar.
- Además queda afuera: Consultas de stock a demanda fuera del horario programado; Manejo de operaciones canceladas o con errores (solo se marcan como alerta); Alertas por stock bajo

## Rebanadas

| Rebanada | Qué hace | Escenarios | Rama | Estado |
| :- | :- | :- | :- | :- |
| R0 | Base del proyecto: TypeScript, vitest y configuración | — | r0-base-proyecto | hecha |
| R1 | Leer mails con "stock" en el asunto; los que no se entienden pasan como alerta | ESC-1, ESC-5 | r1-leer-mails | hecha |
| R2 | Descontar cada operación una sola vez y en bloque; alertas por faltante o producto inexistente | ESC-2, ESC-6, ESC-7, ESC-8 | r2-descontar-stock | hecha |
| R3 | Armar el informe con la existencia vigente y las alertas | ESC-3 | r3-armar-informe | hecha |
| R4 | Día de envío, envío a cada vendedor, reintentos y adaptadores falsos y nulos | ESC-4, ESC-9 | r4-envio-programado | hecha |

Cada rebanada se hizo con prueba primero (`test(...)`) y después el código (`feat(...)`), integrada en `main` sin commits de fusión.

## Dónde está cada cosa
| Pieza | Archivo |
| :- | :- |
| Valores del negocio (palabra del asunto, días, textos) | `src/config.ts` |
| Tipos de datos | `src/dominio/tipos.ts` |
| Lector de operaciones | `src/dominio/lector.ts` |
| Conciliador de stock | `src/dominio/conciliador.ts` |
| Armador del informe | `src/dominio/informe.ts` |
| Orquestador | `src/aplicacion/orquestador.ts` |
| Puertos (Buzón, Planilla, Registro, Reloj) | `src/puertos.ts` |
| Adaptadores falsos y nulos | `src/adaptadores/falsos.ts`, `src/adaptadores/nulos.ts` |
| Pruebas | `tests/lector.test.ts`, `tests/conciliador.test.ts`, `tests/informe.test.ts`, `tests/orquestador.test.ts` |

## Escenario por prueba
| Escenario | Pruebas |
| :- | :- |
| ESC-1 | lector, orquestador |
| ESC-2 | conciliador, orquestador |
| ESC-3 | informe |
| ESC-4 | orquestador |
| ESC-5 | lector, informe |
| ESC-6 | conciliador, informe |
| ESC-7 | conciliador |
| ESC-8 | conciliador, orquestador |
| ESC-9 | orquestador |

## Lo que todavía NO está hecho
- No hay adaptador real: falta la tarea programada de Claude que conecta este código con Gmail y Google Sheets. Los conectores de Google no están conectados todavía (etapa 3). Hasta entonces el sistema solo se probó con adaptadores falsos y no envió ningún mail real.
- La lista de casillas de los vendedores y la ubicación de la planilla siguen sin definir.
- El formato del mail es provisional: `Operación: 1234` y una línea `código: cantidad` por producto, con asunto que contiene "stock". Comercial todavía no lo confirmó.
- Si falla la lectura dos veces, el error se devuelve pero todavía no se avisa a nadie.
- Si se guarda el descuento en la planilla y falla el registro de operaciones, la próxima corrida podría volver a descontarlas. Ese caso no está cubierto con prueba; la etapa 5 lo revisa.
- El envío programado de Gmail no se verificó.
