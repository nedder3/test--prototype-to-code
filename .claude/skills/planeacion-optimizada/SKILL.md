---
name: planeacion-optimizada
description: Planifica con poco costo. Usar en las etapas 1 y 2 para escribir la especificación con escenarios Gherkin y decidir la arquitectura y el stack.
---
# Planeación optimizada
- Trabajá desde `docs/ficha-artefacto.md`, no desde el artefacto crudo.
- E1: escribí `docs/especificacion.md` con escenarios `ESC-n` en Gherkin (`# language: es`). Cada regla de negocio tiene al menos un escenario.
- E2: escribí `docs/arquitectura.md`. Módulos pequeños, dependencias inyectadas, capacidades como puertos con adaptador real, falso y nulo. Mantené el framework original salvo razón escrita.
- Registrá cada decisión en `docs/decisiones.md` con motivo y alternativa descartada.
- Opus solo si la clase es C o D y con entrada compacta. Mostrá el costo estimado antes.
- Preguntá una cosa por vez. Cerrá con pedido de aprobación.
