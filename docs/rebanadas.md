# Rebanadas: Control de stock automatizado por mail

> BORRADOR POR CONFIRMAR. Una rebanada candidata por etapa del proceso. `/etapa-4` las reordena y aprueba.

## MVP propuesto
Es la primera versión que ya sirve de punta a punta. `/etapa-4` arranca por acá y lo confirma con la persona.

- Objetivo: Enviar a los vendedores por mail el stock actualizado del Excel, descontando las operaciones comerciales ya finalizadas.
- Pasos del proceso incluidos: 1 Leer mails de operaciones finalizadas; 2 Descontar stock en el Excel; 3 Armar informe de existencias; 4 Enviar informe a vendedores
- Entrega: Un mail día por medio a las 8 am con la existencia al día de cada producto.
- Además queda afuera: Consultas de stock a demanda fuera del horario programado; Manejo de operaciones canceladas o con errores; Alertas por stock bajo

## Rebanadas candidatas

| Rebanada | Etapa del proceso | Actúa | Escenarios | Depende de |
| :- | :- | :- | :- | :- |
| R1 | Leer mails de operaciones finalizadas | sistema | ESC-1 | nada |
| R2 | Descontar stock en el Excel | script | ESC-2 | R1 |
| R3 | Armar informe de existencias | script | ESC-3 | R2 |
| R4 | Enviar informe a vendedores | sistema | ESC-4 | R3 |

Cada rebanada: prueba primero, código mínimo, commit de una sola línea con el estilo de `commits-trazables` (`test(alcance): ...` primero y `feat(alcance): ...` después). Los escenarios se referencian con `@ESC-n` en las pruebas.
