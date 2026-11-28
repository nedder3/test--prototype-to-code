# Control de stock automatizado por mail

Centraliza la existencia de productos al día en que se consulta y la envía por mail día por medio a las 8 am. Sirve para que los vendedores sepan si hay stock antes de ofrecer un producto a sus clientes.

Este proyecto replica y mejora un artefacto creado en Claude web, desktop o cowork. Se trabaja por etapas guiadas, de la E0 a la E7. Todo lo que escribas acá es para personas del negocio: lenguaje claro, es-AR, sin jerga.

## Datos del proyecto
- Sector: otro
- Clase de criticidad: B (A simple, B reglas de negocio, C reglas críticas o datos sensibles, D alto impacto económico, legal o de salud)
- Perfil de quien lo conduce: negocio, sin programar (confirmado en E0)
- Quién lo usa: Vendedores
- Datos sensibles: ninguno, solo productos y cantidades (confirmado en E0)
- Framework detectado: no hay artefacto original; se decide en /etapa-2
- Reglas de negocio principales (borrador, completas en @.claude/rules/negocio.md):
  - El stock no se descuenta hasta que se finaliza la operación comercial correspondiente
  - La finalización de la operación comercial se informa mediante un mail de comercial
  - El informe de existencias se envía día por medio a las 8 am
- Detalle completo y estado de cada dato: `docs/ficha-artefacto.md` (no se carga sola: leela cuando la necesites)

## Flujo de trabajo
Las etapas, sus entradas, salidas y puertas están en @docs/flujo.md. Se avanza con los comandos guiados:
`/etapa-0` extracción, `/etapa-1` especificación, `/etapa-2` arquitectura, `/etapa-3` entorno, `/etapa-4` implementación, `/etapa-5` auditoría, `/etapa-6` UX y marca, `/etapa-7` entrega.
No saltees etapas. No empieces una etapa si la anterior no tiene su aprobación escrita en `docs/`.

## Reglas que nunca se rompen
1. No inventes datos del negocio. Si falta algo, marcalo como "faltante" y preguntá.
2. Una pregunta por vez, con opciones cuando se pueda.
3. Antes de gastar mucho (Opus, varios subagentes, regenerar algo grande) mostrá el costo estimado y esperá confirmación.
4. Se cambia el componente, no el artefacto entero. Regenerar todo necesita aprobación explícita. Ver `ahorro-tokens`.
5. Sin claves en el código ni en el HTML final. Sin datos reales de clientes o pacientes en capturas, pruebas ni ejemplos.
6. Pruebas primero. Cada escenario ESC tiene al menos una prueba que lo referencia.
7. El estilo visual original se respeta. Rediseñar es opcional y lo pide la persona. Ver `ux-branding-accesibilidad`.
8. Cada commit es una sola línea: `tipo(alcance): descripción` en inglés. Ver `commits-trazables`.

## Cómo se organiza
- `docs/`: especificación, capturas de referencia, decisiones y moldes de cada documento.
- `src/` y `tests/`: el código y sus pruebas.
- `.claude/skills/`: los procedimientos de cada etapa. `.claude/agents/`: lector, implementador y auditor. `.claude/rules/`: reglas por tema (negocio, código, pruebas y visual). `.claude/hooks/`: guardias automáticas.

## Modelos
El modelo por defecto es Sonnet. Opus se usa una sola vez y con entrada compacta en E1, E2 y la auditoría global de E5 (solo clases C y D). Haiku lee y resume.

## Antes de cerrar cada etapa
Actualizá `docs/decisiones.md` si se tomó una decisión, y avisá qué archivo quedó listo para aprobar.
