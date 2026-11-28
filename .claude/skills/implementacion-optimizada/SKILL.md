---
name: implementacion-optimizada
description: Implementa por rebanadas verticales con pruebas primero y cambios mínimos. Usar en la etapa 4.
---
# Implementación optimizada
1. Dividí en rebanadas según `docs/especificacion.md` y anotalas en `docs/rebanadas.md`. Van en secuencia salvo que sean independientes y la persona apruebe paralelizar.
2. Por cada rebanada: prueba que falla, código mínimo que la pasa, refactor.
3. Seguí `.claude/rules/codigo.md` y `.claude/rules/pruebas.md`.
4. Cambiá solo el componente afectado. Regenerar el artefacto entero requiere aprobación explícita.
5. Una rama corta por rebanada y commit con la skill `commits-trazables`.
6. Al terminar cada rebanada, corré las pruebas y mostrá el resultado real, no una suposición.
