---
name: auditoria-optimizada
description: Audita lo construido contra la especificación, con foco en pruebas, seguridad, datos sensibles y accesibilidad. Usar en la etapa 5.
---
# Auditoría optimizada
1. Primero pasada barata: corré pruebas, linter y búsqueda de claves.
2. Contrastá cada `ESC-n` con su prueba y su código. Marcá los que no tienen prueba.
3. Revisá: claves en código o HTML, datos reales en ejemplos, manejo de errores, límites de entrada, texto de IA insertado como HTML.
4. Accesibilidad básica según `.claude/rules/visual.md`.
5. Clases A y B: Sonnet. Clases C y D: agente `auditor` (Opus) una sola vez con entrada compacta.
6. Escribí `docs/auditoria.md` con hallazgos por gravedad, ruta y evidencia. No corrijas en esta etapa: la persona decide qué se arregla.
