---
paths:
  - "tests/**/*"
  - "src/**/*.test.*"
---
# Reglas de pruebas
- Primero la prueba, después el código. Cada prueba referencia su escenario `ESC-n`.
- Nombres en estilo Gherkin: "Dado …, cuando …, entonces …".
- Pruebas rápidas, independientes, repetibles, que se autoverifican y escritas a tiempo (FIRST).
- Los casos con varias combinaciones van parametrizados.
- Los datos de prueba salen de fábricas y son siempre inventados. Nunca datos reales de clientes o pacientes.
- Rigor según clase: A pruebas unitarias; B suma integración; C y D suman casos límite y cada regla crítica con su prueba.
