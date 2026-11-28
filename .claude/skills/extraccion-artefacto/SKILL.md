---
name: extraccion-artefacto
description: Extrae y documenta un artefacto creado en Claude web, desktop o cowork. Usar en la etapa 0 para armar la ficha, clasificarlo A a D y fijar la línea base.
when_to_use: Cuando la persona cuenta la idea en texto libre o entrega el código o HTML del artefacto original.
---
# Extracción del artefacto
1. Pedí el texto libre de la idea o el archivo del artefacto. Un enlace a un artefacto no se puede abrir desde acá: pedí el contenido.
2. Si hay archivo, usá el agente `lector` para resumirlo. No lo copies completo al contexto.
3. Completá `docs/ficha-artefacto.md`: objetivo, quién lo usa, entradas, salidas, reglas de negocio, capacidades usadas (IA, archivos, conectores), librerías, estilo visual.
4. Marcá cada dato como "dicho por la persona", "visto en el código" o "faltante". No inventes.
5. Clasificá la clase A a D y justificá en una línea.
6. Anotá los errores heredados del original y preguntá caso por caso si se corrigen.
7. Guardá una captura de referencia sin datos reales en `docs/referencias/`.
Cierre: pedí aprobación de la ficha.
