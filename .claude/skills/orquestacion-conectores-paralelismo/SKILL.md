---
name: orquestacion-conectores-paralelismo
description: Decide qué conectores activar y cuándo paralelizar con agentes efímeros. Usar en la etapa 3 y cada vez que se piense sumar una conexión.
---
# Conectores y paralelismo
1. Partí de `.mcp.json` vacío. Sumá solo el conector que una etapa necesita y justificalo en `docs/entorno.md`.
2. Los servidores de `.mcp.json` piden aprobación al abrir el proyecto. Avisá a la persona.
3. Claves siempre por variable de entorno con la forma `${NOMBRE}`. Nunca el valor.
4. Paralelizá solo tareas independientes y lectoras. Para escribir, secuencial por defecto.
5. Cada agente efímero recibe una tarea acotada y devuelve un resumen. Mostrá el costo antes de lanzarlos.
6. Si un conector falla dos veces, frená y preguntá.
