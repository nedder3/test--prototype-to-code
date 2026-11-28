# Auditoría: Control de stock automatizado por mail

> BORRADOR POR CONFIRMAR. Lista de control armada con lo que dijo la persona. `/etapa-5` la ejecuta y registra los hallazgos acá.

### Generales
- [ ] Todas las pruebas pasan y cada ESC tiene al menos una.
- [ ] No hay claves ni datos reales en el código, los ejemplos ni el HTML final.
- [ ] El texto que viene de la IA se muestra como texto, nunca como HTML.
- [ ] Contraste, foco y teclado cumplen .claude/rules/visual.md.

### Reglas del negocio (cada una con su prueba)
- [ ] El stock no se descuenta hasta que se finaliza la operación comercial correspondiente
- [ ] La finalización de la operación comercial se informa mediante un mail de comercial
- [ ] El informe de existencias se envía día por medio a las 8 am

### Riesgos detectados por etapa
- [ ] Etapa 1 (Leer mails de operaciones finalizadas): Que el mail no tenga un formato claro
- [ ] Etapa 1 (Leer mails de operaciones finalizadas): Que se procese dos veces el mismo mail
- [ ] Etapa 2 (Descontar stock en el Excel): Que la cantidad a descontar supere la existencia
- [ ] Etapa 2 (Descontar stock en el Excel): Que el producto no figure en el Excel
- [ ] Etapa 3 (Armar informe de existencias): Que el informe salga con datos desactualizados
- [ ] Etapa 4 (Enviar informe a vendedores): Que el mail no se envíe en horario
- [ ] Etapa 4 (Enviar informe a vendedores): Que no llegue a algún vendedor

### Datos sensibles
- [ ] El material no menciona datos sensibles. Confirmarlo.

### Clase B
- [ ] Auditoría con Sonnet. Subir a Opus si la clase resulta ser C o D.

## Hallazgos
(se completan en `/etapa-5`)
