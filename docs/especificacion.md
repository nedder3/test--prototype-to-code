# Especificación: Control de stock automatizado por mail

> ETAPA 1 APROBADA por la persona el 2026-11-28 (mensaje en el chat: "Aprobada, seguí"). Armada con las respuestas de la persona del 2026-11-28. Lo que sigue "por confirmar" no está decidido.

## Reglas de negocio
- R1. El stock no se descuenta hasta que se finaliza la operación comercial correspondiente. (dicho por la persona)
- R2. La finalización de la operación comercial se informa mediante un mail de comercial, en texto libre, con un número de operación. (dicho por la persona)
- R3. El informe de existencias se envía a las 8 am los lunes, miércoles y viernes. (dicho por la persona)
- R4. Cada operación se descuenta una sola vez, identificada por su número de operación. (dicho por la persona)
- R5. Si el mail no se entiende, si la cantidad supera la existencia o si el producto no figura en el Excel, no se descuenta nada y el caso se avisa al responsable en un mail aparte, no en el informe de vendedores. (dicho por la persona; ajustado en E6)
- R6. El Excel tiene las columnas código, producto y existencia. El ingreso de mercadería se carga a mano por una persona de depósito o administración. (dicho por la persona)
- R7. Las operaciones canceladas o no finalizadas quedan fuera del proyecto: el stock no se toca. (dicho por la persona)
- R8. El informe llega a cada vendedor por su casilla. (dicho por la persona)

## Escenarios
Cada escenario tiene un identificador ESC-n. Las pruebas de la etapa 4 deben referenciarlos.

```gherkin
# language: es
Característica: Control de stock automatizado por mail

  @ESC-1 @etapa-1
  Escenario: Operación finalizada
    Dado Llegó un mail de comercial con un número de operación y que confirma una operación finalizada
    Cuando El sistema revisa los mails
    Entonces La operación queda en la lista para descontar stock

  @ESC-2 @etapa-2
  Escenario: Operación sin finalizar
    Dado Hay una operación comercial en curso
    Cuando Se actualiza el stock
    Entonces No se descuenta nada de esa operación

  @ESC-3 @etapa-3
  Escenario: Informe con datos al día
    Dado El Excel ya tiene los descuentos aplicados
    Cuando Se arma el informe
    Entonces Muestra la existencia vigente de cada producto

  @ESC-4 @etapa-4
  Escenario: Envío programado
    Dado Es lunes, miércoles o viernes y son las 8 am
    Cuando El sistema dispara el proceso
    Entonces Cada vendedor recibe en su casilla el mail con la existencia al día

  @ESC-5 @etapa-1
  Escenario: Mail que no se entiende
    Dado Llegó un mail de comercial del que no se puede sacar producto o cantidad
    Cuando El sistema revisa los mails
    Entonces No se descuenta nada
    Y El responsable recibe un aviso para revisar ese mail

  @ESC-6 @etapa-2
  Escenario: Cantidad mayor que la existencia
    Dado Una operación finalizada pide más unidades que la existencia del producto
    Cuando Se actualiza el stock
    Entonces No se descuenta nada de esa operación
    Y El responsable recibe un aviso

  @ESC-7 @etapa-2
  Escenario: Producto que no figura en el Excel
    Dado Una operación finalizada menciona un producto que no está en el Excel
    Cuando Se actualiza el stock
    Entonces No se descuenta nada de esa operación
    Y El responsable recibe un aviso

  @ESC-8 @etapa-1
  Escenario: Misma operación en dos mails
    Dado Ya se descontó la operación con cierto número
    Cuando Llega otro mail con el mismo número de operación
    Entonces No se vuelve a descontar

  @ESC-9 @etapa-4
  Escenario: Día sin envío
    Dado Es martes o jueves
    Cuando Llegan las 8 am
    Entonces No se envía el informe
```

## Por confirmar
- Qué hacer si el mail de comercial trae varios productos o varias operaciones a la vez.
- Qué pasa con los feriados que caen en lunes, miércoles o viernes (¿se envía igual?).
- Si el sistema descuenta apenas llega el mail o solo antes de armar el informe de las 8 am.
- Cómo se reconoce un producto en el mail: por código, por nombre o por ambos.
- Dónde se guarda el Excel y quién mantiene la lista de casillas de vendedores.
- A quién se avisa si falla el envío (hoy solo se avisa al responsable de las alertas; la casilla del responsable está por definir).

## Errores heredados
- No hay artefacto original, así que no hay errores heredados.
