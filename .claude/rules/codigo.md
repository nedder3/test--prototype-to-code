# Reglas de código
- Una responsabilidad por módulo. Dependencias inyectadas, nunca creadas adentro.
- Las capacidades externas (IA, archivos, conectores) van detrás de un puerto con adaptador real, falso y nulo.
- Sin valores fijos en el código: textos, límites y URLs van a constantes o configuración.
- Los errores se manejan en un solo lugar y se muestran en lenguaje claro a la persona.
- Cuidá el costo: evitá bucles anidados sobre datos grandes y explicá cualquier O(n²) que quede.
- Mantené el framework y las librerías del artefacto original salvo decisión escrita en `docs/decisiones.md`.
